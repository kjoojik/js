#!/usr/bin/env node

import { createProposal, formatProposal } from "./proposal.js";

function printHelp() {
  console.log(`Usage: propose-js [--seed <value>]

Generuje konkretna propozycje malego projektu JavaScript.

Options:
  --seed <value>  Uzyj stalego ziarna, aby otrzymac powtarzalny wynik
  --help          Pokaz pomoc`);
}

function parseArgs(args) {
  const options = {};

  for (let index = 0; index < args.length; index += 1) {
    const arg = args[index];

    if (arg === "--help" || arg === "-h") {
      options.help = true;
      continue;
    }

    if (arg === "--seed") {
      const value = args[index + 1];

      if (!value || value.startsWith("--")) {
        throw new Error("Opcja --seed wymaga wartosci.");
      }

      options.seed = value;
      index += 1;
      continue;
    }

    throw new Error(`Nieznana opcja: ${arg}`);
  }

  return options;
}

try {
  const options = parseArgs(process.argv.slice(2));

  if (options.help) {
    printHelp();
    process.exitCode = 0;
  } else {
    console.log(formatProposal(createProposal(options.seed)));
  }
} catch (error) {
  console.error(error.message);
  console.error("Uruchom z --help, aby zobaczyc dostepne opcje.");
  process.exitCode = 1;
}
