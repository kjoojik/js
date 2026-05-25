import { getMissingRuntimeConfig, loadConfig } from "./config.js";
import { createApp } from "./server.js";

const config = loadConfig();
const missing = getMissingRuntimeConfig(config);

if (missing.length && !config.dryRun) {
  console.warn(
    `Missing environment variables: ${missing.join(
      ", ",
    )}. The server will start, but webhook processing may fail until they are set.`,
  );
}

const app = createApp({ config });

app.listen(config.port, () => {
  console.log(`WhatsApp agent listening on port ${config.port}`);
});
