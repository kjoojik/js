import { getConfigIssues, loadConfig } from "./config.js";
import { createApp } from "./server.js";

const config = loadConfig();
const issues = getConfigIssues(config);

if ((issues.missing.length || issues.placeholders.length) && !config.dryRun) {
  console.warn(
    [
      "Runtime configuration is incomplete.",
      issues.missing.length
        ? `Missing: ${issues.missing.join(", ")}.`
        : "",
      issues.placeholders.length
        ? `Replace placeholders: ${issues.placeholders.join(", ")}.`
        : "",
      "The server will start, but webhook processing may fail until they are fixed.",
    ]
      .filter(Boolean)
      .join(" "),
  );
}

for (const warning of issues.warnings) {
  console.warn(`Configuration warning: ${warning}`);
}

const app = createApp({ config });

app.listen(config.port, () => {
  console.log(`WhatsApp agent listening on port ${config.port}`);
});
