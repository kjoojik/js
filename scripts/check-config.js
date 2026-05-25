import { getConfigIssues, loadConfig } from "../src/config.js";

const config = loadConfig();
const issues = getConfigIssues(config);

console.log("WhatsApp agent configuration check");
console.log("------------------------------------");
console.log(`PORT: ${config.port}`);
console.log(`DRY_RUN: ${config.dryRun}`);
console.log(`OPENAI_MODEL: ${config.openAiModel}`);
console.log(
  `AUTO_REPLY_ALLOWLIST: ${
    config.allowlist.length ? `${config.allowlist.length} number(s)` : "empty"
  }`,
);

if (!issues.missing.length && !issues.placeholders.length) {
  console.log("\nRequired configuration: OK");
} else {
  if (issues.missing.length) {
    console.log(`\nMissing values: ${issues.missing.join(", ")}`);
  }

  if (issues.placeholders.length) {
    console.log(`\nReplace placeholder values: ${issues.placeholders.join(", ")}`);
  }
}

if (issues.warnings.length) {
  console.log("\nWarnings:");
  for (const warning of issues.warnings) {
    console.log(`- ${warning}`);
  }
}

if (issues.missing.length || issues.placeholders.length) {
  console.log("\nConfig is not ready for live auto-replies yet.");
  process.exitCode = 1;
} else {
  console.log("\nConfig is ready.");
}
