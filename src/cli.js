#!/usr/bin/env node

import { formatProposal, getProposal, listCategories } from "./proposals.js";

const HELP = `Usage: zaproponuj [options]

Options:
  -c, --category <name>   Limit the proposal to one category.
  -s, --seed <value>      Pick a stable proposal for a seed.
      --list-categories   Print available categories.
  -h, --help              Show this help message.

Examples:
  npm start
  npm start -- --category automation
  npm start -- --seed monday`;

function main(argv) {
  const options = parseArgs(argv);

  if (options.help) {
    console.log(HELP);
    return;
  }

  if (options.listCategories) {
    console.log(listCategories().join("\n"));
    return;
  }

  const proposal = getProposal({
    category: options.category,
    seed: options.seed
  });
  console.log(formatProposal(proposal));
}

function parseArgs(argv) {
  const options = {};

  for (let index = 0; index < argv.length; index += 1) {
    const argument = argv[index];

    if (argument === "--help" || argument === "-h") {
      options.help = true;
    } else if (argument === "--list-categories") {
      options.listCategories = true;
    } else if (argument === "--category" || argument === "-c") {
      options.category = readValue(argv, index, argument);
      index += 1;
    } else if (argument === "--seed" || argument === "-s") {
      options.seed = readValue(argv, index, argument);
      index += 1;
    } else {
      throw new Error(`Unknown option "${argument}". Use --help for usage.`);
    }
  }

  return options;
}

function readValue(argv, index, optionName) {
  const value = argv[index + 1];
  if (!value || value.startsWith("-")) {
    throw new Error(`Option ${optionName} requires a value.`);
  }
  return value;
}

try {
  main(process.argv.slice(2));
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
