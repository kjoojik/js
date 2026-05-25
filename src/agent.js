import OpenAI from "openai";

const MAX_REPLY_CHARS = 800;

export function normalizePhoneNumber(value) {
  return String(value || "").replace(/[^\d]/g, "");
}

export function createOpenAIClient(apiKey) {
  if (!apiKey) {
    return null;
  }

  return new OpenAI({ apiKey });
}

export function shouldAutoReply(message, config) {
  if (!message || message.type !== "text") {
    return { allowed: false, reason: "unsupported_message_type" };
  }

  const text = String(message.text || "").trim();
  if (!text) {
    return { allowed: false, reason: "empty_message" };
  }

  if (text.length > config.maxIncomingChars) {
    return { allowed: false, reason: "message_too_long" };
  }

  const sender = normalizePhoneNumber(message.from);
  const allowlist = config.allowlist.map(normalizePhoneNumber);
  if (allowlist.length > 0 && !allowlist.includes(sender)) {
    return { allowed: false, reason: "sender_not_allowlisted" };
  }

  const lowered = text.toLowerCase();
  const blockedKeyword = config.blockedKeywords.find((keyword) =>
    lowered.includes(keyword.toLowerCase()),
  );
  if (blockedKeyword) {
    return {
      allowed: false,
      reason: "blocked_keyword",
      blockedKeyword,
    };
  }

  return { allowed: true };
}

export function buildSystemPrompt(config) {
  return [
    `Piszesz odpowiedzi na WhatsApp w imieniu osoby: ${config.ownerName}.`,
    config.agentPersona,
    "Zasady bezpieczenstwa:",
    "- Nie obiecuj platnosci, przelewow, decyzji prawnych, medycznych ani finansowych.",
    "- Nie podawaj hasel, kodow, danych bankowych ani innych danych wrazliwych.",
    "- Jesli temat wydaje sie powazny lub wymaga decyzji wlasciciela, napisz krotko, ze wlasciciel odpisze osobiscie.",
    "- Odpowiedz maksymalnie w 2-3 zdaniach, bez formatowania Markdown.",
  ].join("\n");
}

export function sanitizeReply(text) {
  const normalized = String(text || "")
    .replace(/\s+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();

  if (normalized.length <= MAX_REPLY_CHARS) {
    return normalized;
  }

  return `${normalized.slice(0, MAX_REPLY_CHARS - 3).trim()}...`;
}

function getResponseText(response) {
  if (response?.output_text) {
    return response.output_text;
  }

  const firstText = response?.output
    ?.flatMap((item) => item.content || [])
    ?.find((content) => content.type === "output_text" || content.text);

  return firstText?.text || "";
}

export async function generateReply(message, config, openaiClient) {
  const decision = shouldAutoReply(message, config);
  if (!decision.allowed) {
    return { skipped: true, reason: decision.reason, decision };
  }

  if (!openaiClient) {
    throw new Error("OPENAI_API_KEY is required to generate replies");
  }

  const response = await openaiClient.responses.create({
    model: config.openAiModel,
    input: [
      {
        role: "system",
        content: buildSystemPrompt(config),
      },
      {
        role: "user",
        content: [
          `Nadawca: ${message.profileName || message.from}`,
          `Wiadomosc: ${message.text}`,
          "Napisz odpowiedz, ktora mozna wyslac bez dalszej edycji.",
        ].join("\n"),
      },
    ],
    max_output_tokens: 220,
    temperature: 0.4,
  });

  const replyText = sanitizeReply(getResponseText(response));
  if (!replyText) {
    throw new Error("OpenAI returned an empty reply");
  }

  return { skipped: false, replyText };
}
