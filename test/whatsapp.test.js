import assert from "node:assert/strict";
import crypto from "node:crypto";
import test from "node:test";
import {
  extractIncomingMessages,
  sendWhatsAppMessage,
  verifyMetaSignature,
} from "../src/whatsapp.js";

test("extracts text messages from WhatsApp webhook payload", () => {
  const payload = {
    entry: [
      {
        changes: [
          {
            value: {
              contacts: [
                {
                  wa_id: "48123456789",
                  profile: { name: "Anna" },
                },
              ],
              messages: [
                {
                  id: "wamid.1",
                  from: "48123456789",
                  timestamp: "1710000000",
                  type: "text",
                  text: { body: "Czesc" },
                },
              ],
            },
          },
        ],
      },
    ],
  };

  assert.deepEqual(extractIncomingMessages(payload), [
    {
      id: "wamid.1",
      from: "48123456789",
      timestamp: "1710000000",
      type: "text",
      text: "Czesc",
      profileName: "Anna",
    },
  ]);
});

test("verifies Meta webhook signature", () => {
  const body = Buffer.from(JSON.stringify({ hello: "world" }));
  const secret = "app-secret";
  const signature = `sha256=${crypto
    .createHmac("sha256", secret)
    .update(body)
    .digest("hex")}`;

  assert.equal(verifyMetaSignature(body, signature, secret), true);
  assert.equal(verifyMetaSignature(body, "sha256=bad", secret), false);
});

test("sends WhatsApp text message through Graph API", async () => {
  const calls = [];
  const fetchImpl = async (url, options) => {
    calls.push({ url, options });
    return {
      ok: true,
      json: async () => ({ messages: [{ id: "wamid.reply" }] }),
    };
  };

  const response = await sendWhatsAppMessage({
    to: "48123456789",
    text: "Hej!",
    config: {
      dryRun: false,
      graphApiVersion: "v20.0",
      phoneNumberId: "123",
      accessToken: "token",
    },
    fetchImpl,
  });

  assert.deepEqual(response, { messages: [{ id: "wamid.reply" }] });
  assert.equal(
    calls[0].url,
    "https://graph.facebook.com/v20.0/123/messages",
  );
  assert.equal(calls[0].options.method, "POST");
  assert.equal(calls[0].options.headers.Authorization, "Bearer token");
  assert.deepEqual(JSON.parse(calls[0].options.body), {
    messaging_product: "whatsapp",
    recipient_type: "individual",
    to: "48123456789",
    type: "text",
    text: { preview_url: false, body: "Hej!" },
  });
});
