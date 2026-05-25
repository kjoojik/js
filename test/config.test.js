import assert from "node:assert/strict";
import test from "node:test";
import {
  getConfigIssues,
  getMissingRuntimeConfig,
  loadConfig,
} from "../src/config.js";

test("loads defaults and comma-separated lists", () => {
  const config = loadConfig({
    WHATSAPP_VERIFY_TOKEN: "verify",
    WHATSAPP_ACCESS_TOKEN: "access",
    WHATSAPP_PHONE_NUMBER_ID: "phone-id",
    OPENAI_API_KEY: "openai",
    AUTO_REPLY_ALLOWLIST: " +48 123 456 789,48987654321 ",
    BLOCKED_KEYWORDS: "blik,bank",
  });

  assert.equal(config.port, 3000);
  assert.deepEqual(config.allowlist, ["+48 123 456 789", "48987654321"]);
  assert.deepEqual(config.blockedKeywords, ["blik", "bank"]);
});

test("reports missing runtime config", () => {
  const config = loadConfig({});

  assert.deepEqual(getMissingRuntimeConfig(config), [
    "WHATSAPP_VERIFY_TOKEN",
    "WHATSAPP_ACCESS_TOKEN",
    "WHATSAPP_PHONE_NUMBER_ID",
    "OPENAI_API_KEY",
  ]);
});

test("reports placeholder values and safety warnings", () => {
  const config = loadConfig({
    WHATSAPP_VERIFY_TOKEN: "change-me-to-a-long-random-string",
    WHATSAPP_ACCESS_TOKEN: "your-meta-access-token",
    WHATSAPP_PHONE_NUMBER_ID: "your-whatsapp-phone-number-id",
    WHATSAPP_APP_SECRET: "your-meta-app-secret",
    OPENAI_API_KEY: "your-openai-api-key",
  });

  const issues = getConfigIssues(config);

  assert.deepEqual(issues.missing, []);
  assert.deepEqual(issues.placeholders, [
    "WHATSAPP_VERIFY_TOKEN",
    "WHATSAPP_ACCESS_TOKEN",
    "WHATSAPP_PHONE_NUMBER_ID",
    "OPENAI_API_KEY",
    "WHATSAPP_APP_SECRET",
  ]);
  assert.deepEqual(issues.warnings, [
    "AUTO_REPLY_ALLOWLIST is empty, the agent may answer any sender",
  ]);
});
