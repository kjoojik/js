import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";

const rootDir = path.resolve(import.meta.dirname, "..");
const examplePath = path.join(rootDir, ".env.example");
const envPath = path.join(rootDir, ".env");

if (fs.existsSync(envPath)) {
  console.log(".env already exists. I did not overwrite it.");
  console.log("Run `npm run doctor` to see which values still need attention.");
  process.exit(0);
}

const verifyToken = crypto.randomBytes(24).toString("hex");
const template = fs.readFileSync(examplePath, "utf8");

const envFile = template
  .replace(
    "WHATSAPP_VERIFY_TOKEN=change-me-to-a-long-random-string",
    `WHATSAPP_VERIFY_TOKEN=${verifyToken}`,
  )
  .replace("DRY_RUN=false", "DRY_RUN=true");

fs.writeFileSync(envPath, envFile, { mode: 0o600 });

console.log("Created .env with a generated WHATSAPP_VERIFY_TOKEN.");
console.log("DRY_RUN is enabled so local tests will not send WhatsApp messages.");
console.log("Next: paste real Meta/OpenAI values, then run `npm run doctor`.");
