import assert from "node:assert/strict";
import test from "node:test";
import {
  generateReply,
  normalizePhoneNumber,
  sanitizeReply,
  shouldAutoReply,
} from "../src/agent.js";

const baseConfig = {
  ownerName: "Jan",
  agentPersona: "Odpowiadaj naturalnie.",
  allowlist: [],
  blockedKeywords: ["bank", "haslo"],
  maxIncomingChars: 1200,
  openAiModel: "test-model",
};

test("normalizes phone numbers for allowlist checks", () => {
  assert.equal(normalizePhoneNumber("+48 123-456-789"), "48123456789");
});

test("allows plain text messages when no guard blocks them", () => {
  const decision = shouldAutoReply(
    { type: "text", from: "48123456789", text: "Czesc, co slychac?" },
    baseConfig,
  );

  assert.deepEqual(decision, { allowed: true });
});

test("blocks senders outside allowlist", () => {
  const decision = shouldAutoReply(
    { type: "text", from: "48123456789", text: "Hej" },
    { ...baseConfig, allowlist: ["48999999999"] },
  );

  assert.equal(decision.allowed, false);
  assert.equal(decision.reason, "sender_not_allowlisted");
});

test("blocks sensitive keywords", () => {
  const decision = shouldAutoReply(
    { type: "text", from: "48123456789", text: "Podaj haslo do konta" },
    baseConfig,
  );

  assert.equal(decision.allowed, false);
  assert.equal(decision.reason, "blocked_keyword");
  assert.equal(decision.blockedKeyword, "haslo");
});

test("sanitizes oversized replies", () => {
  const reply = sanitizeReply("a".repeat(900));

  assert.equal(reply.length, 800);
  assert.ok(reply.endsWith("..."));
});

test("generates reply with OpenAI Responses API client", async () => {
  const mockClient = {
    responses: {
      create: async (request) => {
        assert.equal(request.model, "test-model");
        assert.equal(request.input[0].role, "system");
        return { output_text: "Jasne, dzieki za wiadomosc." };
      },
    },
  };

  const result = await generateReply(
    { type: "text", from: "48123456789", text: "Hej", profileName: "Anna" },
    baseConfig,
    mockClient,
  );

  assert.deepEqual(result, {
    skipped: false,
    replyText: "Jasne, dzieki za wiadomosc.",
  });
});
