import crypto from "node:crypto";

export function extractIncomingMessages(payload) {
  const messages = [];

  for (const entry of payload?.entry || []) {
    for (const change of entry.changes || []) {
      const value = change.value || {};
      const contactsByWaId = new Map(
        (value.contacts || []).map((contact) => [contact.wa_id, contact]),
      );

      for (const message of value.messages || []) {
        const contact = contactsByWaId.get(message.from);
        messages.push({
          id: message.id,
          from: message.from,
          timestamp: message.timestamp,
          type: message.type,
          text: message.text?.body || "",
          profileName: contact?.profile?.name || "",
        });
      }
    }
  }

  return messages;
}

export function verifyMetaSignature(rawBody, signatureHeader, appSecret) {
  if (!appSecret) {
    return true;
  }

  if (!rawBody || !signatureHeader?.startsWith("sha256=")) {
    return false;
  }

  const expected = `sha256=${crypto
    .createHmac("sha256", appSecret)
    .update(rawBody)
    .digest("hex")}`;

  const expectedBuffer = Buffer.from(expected, "utf8");
  const actualBuffer = Buffer.from(signatureHeader, "utf8");

  if (expectedBuffer.length !== actualBuffer.length) {
    return false;
  }

  return crypto.timingSafeEqual(expectedBuffer, actualBuffer);
}

export async function sendWhatsAppMessage({
  to,
  text,
  config,
  fetchImpl = fetch,
}) {
  if (config.dryRun) {
    return { dryRun: true, to, text };
  }

  if (!config.accessToken || !config.phoneNumberId) {
    throw new Error(
      "WHATSAPP_ACCESS_TOKEN and WHATSAPP_PHONE_NUMBER_ID are required to send replies",
    );
  }

  const url = `https://graph.facebook.com/${config.graphApiVersion}/${config.phoneNumberId}/messages`;
  const response = await fetchImpl(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${config.accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      messaging_product: "whatsapp",
      recipient_type: "individual",
      to,
      type: "text",
      text: {
        preview_url: false,
        body: text,
      },
    }),
  });

  if (!response.ok) {
    const body = await response.text();
    throw new Error(`WhatsApp API returned ${response.status}: ${body}`);
  }

  return response.json();
}
