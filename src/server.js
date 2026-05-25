import express from "express";
import { createOpenAIClient, generateReply } from "./agent.js";
import { loadConfig } from "./config.js";
import {
  extractIncomingMessages,
  sendWhatsAppMessage,
  verifyMetaSignature,
} from "./whatsapp.js";

function rememberProcessedMessage(processedIds, messageId, maxSize = 1000) {
  if (!messageId) {
    return false;
  }

  if (processedIds.has(messageId)) {
    return true;
  }

  processedIds.add(messageId);
  if (processedIds.size > maxSize) {
    const oldest = processedIds.values().next().value;
    processedIds.delete(oldest);
  }

  return false;
}

export function createApp({
  config = loadConfig(),
  openaiClient = createOpenAIClient(config.openAiApiKey),
  fetchImpl = fetch,
  logger = console,
} = {}) {
  const app = express();
  const processedIds = new Set();

  app.use(
    express.json({
      verify: (req, _res, buffer) => {
        req.rawBody = buffer;
      },
    }),
  );

  app.get("/health", (_req, res) => {
    res.json({ ok: true, dryRun: config.dryRun });
  });

  app.get("/webhook", (req, res) => {
    const mode = req.query["hub.mode"];
    const token = req.query["hub.verify_token"];
    const challenge = req.query["hub.challenge"];

    if (mode === "subscribe" && token === config.verifyToken && challenge) {
      res.status(200).send(challenge);
      return;
    }

    res.sendStatus(403);
  });

  app.post("/webhook", async (req, res) => {
    const signature = req.header("x-hub-signature-256");
    if (!verifyMetaSignature(req.rawBody, signature, config.appSecret)) {
      res.sendStatus(403);
      return;
    }

    const messages = extractIncomingMessages(req.body);
    const results = [];

    for (const message of messages) {
      if (rememberProcessedMessage(processedIds, message.id)) {
        results.push({ messageId: message.id, skipped: true, reason: "duplicate" });
        continue;
      }

      try {
        const generated = await generateReply(message, config, openaiClient);
        if (generated.skipped) {
          results.push({
            messageId: message.id,
            skipped: true,
            reason: generated.reason,
          });
          continue;
        }

        const delivery = await sendWhatsAppMessage({
          to: message.from,
          text: generated.replyText,
          config,
          fetchImpl,
        });

        results.push({
          messageId: message.id,
          skipped: false,
          delivery,
        });
      } catch (error) {
        logger.error("Failed to process WhatsApp message", {
          messageId: message.id,
          error: error.message,
        });
        results.push({
          messageId: message.id,
          skipped: true,
          reason: "processing_error",
        });
      }
    }

    res.status(200).json({ received: true, processed: results });
  });

  return app;
}
