#!/usr/bin/env node

import {
  formatProposal,
  generateProposal,
  listCategories,
} from "../src/proposal.js";

function printHelp() {
  console.log(`Usage: zaproponuj [options]

Options:
  --category <name>  Limit proposals to a category.
  --seed <value>     Pick a repeatable proposal for the same seed.
  --list-categories  Print available categories.
  -h, --help         Show this help message.`);
}

function parseArgs(args) {
  const options = {};

  for (let index = 0; index < args.length; index += 1) {
    const arg = args[index];

    if (arg === "--category") {
      options.category = args[index + 1];
      index += 1;
    } else if (arg === "--seed") {
      options.seed = args[index + 1];
      index += 1;
    } else if (arg === "--list-categories") {
      options.listCategories = true;
    } else if (arg === "-h" || arg === "--help") {
      options.help = true;
    } else {
      throw new Error(`Unknown option: ${arg}`);
    }
  }

  if (options.category === undefined && args.includes("--category")) {
    throw new Error("--category requires a value");
  }

  if (options.seed === undefined && args.includes("--seed")) {
    throw new Error("--seed requires a value");
  }

  return options;
}

function main(args = process.argv.slice(2)) {
  const options = parseArgs(args);

  if (options.help) {
    printHelp();
    return;
  }

  if (options.listCategories) {
    console.log(listCategories().join("\n"));
    return;
  }

  console.log(formatProposal(generateProposal(options)));
}

try {
  main();
} catch (error) {
  console.error(`Error: ${error.message}`);
  process.exitCode = 1;
}
