#!/usr/bin/env node

import {
  createSeededRandom,
  listCategories,
  pickProposal
} from "./proposals.js";

try {
  const args = parseArgs(process.argv.slice(2));

  if (args.help) {
    printHelp();
    process.exit(0);
  }

  if (args.listCategories) {
    console.log(listCategories().join("\n"));
    process.exit(0);
  }

  const proposal = pickProposal({
    category: args.category,
    random: args.seed === undefined ? Math.random : createSeededRandom(args.seed)
  });

  printProposal(proposal);
} catch (error) {
  console.error(error.message);
  console.error("Run with --help for usage.");
  process.exit(1);
}

function parseArgs(argv) {
  const parsed = {};

  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];

    if (arg === "--help" || arg === "-h") {
      parsed.help = true;
    } else if (arg === "--list-categories") {
      parsed.listCategories = true;
    } else if (arg === "--category" || arg === "-c") {
      parsed.category = readValue(argv, index, arg);
      index += 1;
    } else if (arg.startsWith("--category=")) {
      parsed.category = arg.slice("--category=".length);
    } else if (arg === "--seed" || arg === "-s") {
      parsed.seed = readValue(argv, index, arg);
      index += 1;
    } else if (arg.startsWith("--seed=")) {
      parsed.seed = arg.slice("--seed=".length);
    } else {
      throw new Error(`Unknown option: ${arg}`);
    }
  }

  return parsed;
}

function readValue(argv, index, option) {
  const value = argv[index + 1];

  if (!value || value.startsWith("-")) {
    throw new Error(`Missing value for ${option}`);
  }

  return value;
}

function printProposal(proposal) {
  console.log(`${proposal.title} [${proposal.category}]`);
  console.log(proposal.summary);
  console.log(`Difficulty: ${proposal.difficulty}`);
  console.log("Next steps:");

  for (const step of proposal.nextSteps) {
    console.log(`- ${step}`);
  }
}

function printHelp() {
  console.log(`Usage: propose [options]

Options:
  -c, --category <name>     Limit proposals to a category
  -s, --seed <value>        Pick deterministically from a seed
      --list-categories     Print available categories
  -h, --help                Show this help
`);
}
