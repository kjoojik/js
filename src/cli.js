#!/usr/bin/env node

import { formatSuggestion, generateSuggestion, listFilters } from "./suggestions.js";

const HELP = `JS Idea Compass

Usage:
  node src/cli.js [--focus value] [--effort value] [--seed value] [--json]

Options:
  --focus value   One of: ${listFilters().focus.join(", ")}
  --effort value  One of: ${listFilters().effort.join(", ")}
  --seed value    Text used to pick a deterministic proposal
  --json          Print machine-readable JSON
  --help          Show this help message
`;

export function parseArgs(argv) {
  const options = {};

  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];

    if (arg === "--help" || arg === "-h") {
      options.help = true;
      continue;
    }

    if (arg === "--json") {
      options.json = true;
      continue;
    }

    if (arg === "--focus" || arg === "--effort" || arg === "--seed") {
      const value = argv[index + 1];

      if (!value || value.startsWith("--")) {
        throw new Error(`Missing value for ${arg}.`);
      }

      options[arg.slice(2)] = value;
      index += 1;
      continue;
    }

    throw new Error(`Unknown argument "${arg}". Use --help for usage.`);
  }

  return options;
}

export function run(argv = process.argv.slice(2), streams = process) {
  try {
    const options = parseArgs(argv);

    if (options.help) {
      streams.stdout.write(HELP);
      return 0;
    }

    const suggestion = generateSuggestion(options);
    const output = options.json
      ? `${JSON.stringify(suggestion, null, 2)}\n`
      : `${formatSuggestion(suggestion)}\n`;

    streams.stdout.write(output);
    return 0;
  } catch (error) {
    streams.stderr.write(`${error.message}\n`);
    return 1;
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  process.exitCode = run();
}
