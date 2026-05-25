import dotenv from "dotenv";

dotenv.config();

const DEFAULT_BLOCKED_KEYWORDS = [
  "blik",
  "bank",
  "konto",
  "przelew",
  "haslo",
  "password",
  "pin",
  "kod",
  "prawnik",
  "umowa",
  "lekarz",
  "medycz",
  "pilne",
  "emergency",
];

function splitCsv(value) {
  if (!value) {
    return [];
  }

  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

function readNumber(value, fallback) {
  const parsed = Number.parseInt(value, 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}

export function loadConfig(env = process.env) {
  return {
    port: readNumber(env.PORT, 3000),
    verifyToken: env.WHATSAPP_VERIFY_TOKEN || "",
    accessToken: env.WHATSAPP_ACCESS_TOKEN || "",
    phoneNumberId: env.WHATSAPP_PHONE_NUMBER_ID || "",
    graphApiVersion: env.WHATSAPP_GRAPH_API_VERSION || "v20.0",
    appSecret: env.WHATSAPP_APP_SECRET || "",
    openAiApiKey: env.OPENAI_API_KEY || "",
    openAiModel: env.OPENAI_MODEL || "gpt-4o-mini",
    ownerName: env.OWNER_NAME || "wlasciciel konta",
    agentPersona:
      env.AGENT_PERSONA ||
      "Odpowiadaj krotko, uprzejmie i naturalnie po polsku. Nie udawaj, ze jestes czlowiekiem, jesli rozmowca pyta wprost o automatyzacje.",
    allowlist: splitCsv(env.AUTO_REPLY_ALLOWLIST),
    blockedKeywords: splitCsv(env.BLOCKED_KEYWORDS).length
      ? splitCsv(env.BLOCKED_KEYWORDS)
      : DEFAULT_BLOCKED_KEYWORDS,
    maxIncomingChars: readNumber(env.MAX_INCOMING_CHARS, 1200),
    dryRun: env.DRY_RUN === "true",
  };
}

function isPlaceholder(value) {
  if (!value) {
    return false;
  }

  return [
    "change-me",
    "your-",
    "twoje ",
    "twoj-",
    "token-z-meta",
    "id-numeru-z-meta",
    "sekret-aplikacji-meta",
    "klucz-openai",
  ].some((placeholder) => value.toLowerCase().includes(placeholder));
}

export function getMissingRuntimeConfig(config) {
  const required = {
    WHATSAPP_VERIFY_TOKEN: config.verifyToken,
    WHATSAPP_ACCESS_TOKEN: config.accessToken,
    WHATSAPP_PHONE_NUMBER_ID: config.phoneNumberId,
    OPENAI_API_KEY: config.openAiApiKey,
  };

  return Object.entries(required)
    .filter(([, value]) => !value)
    .map(([name]) => name);
}

export function getConfigIssues(config) {
  const required = {
    WHATSAPP_VERIFY_TOKEN: config.verifyToken,
    WHATSAPP_ACCESS_TOKEN: config.accessToken,
    WHATSAPP_PHONE_NUMBER_ID: config.phoneNumberId,
    OPENAI_API_KEY: config.openAiApiKey,
  };

  const missing = [];
  const placeholders = [];

  for (const [name, value] of Object.entries(required)) {
    if (!value) {
      missing.push(name);
    } else if (isPlaceholder(value)) {
      placeholders.push(name);
    }
  }

  const warnings = [];
  if (!config.appSecret) {
    warnings.push("WHATSAPP_APP_SECRET is not set, webhook signatures are not verified");
  } else if (isPlaceholder(config.appSecret)) {
    placeholders.push("WHATSAPP_APP_SECRET");
  }

  if (config.allowlist.length === 0) {
    warnings.push("AUTO_REPLY_ALLOWLIST is empty, the agent may answer any sender");
  }

  return { missing, placeholders, warnings };
}
