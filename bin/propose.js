#!/usr/bin/env node

import { getProposal, listCategories } from "../src/proposal.js";

function printHelp() {
  console.log(`Uzycie:
  npm start -- [opcje]
  propozycja [opcje]

Opcje:
  --category <nazwa>     Wybierz kategorie propozycji.
  --seed <tekst>         Zwroc deterministyczna propozycje dla podanego tekstu.
  --list-categories      Wypisz dostepne kategorie.
  --help                 Pokaz pomoc.

Przyklady:
  npm start -- --category technologia
  npm start -- --seed cursor
  npm start -- --list-categories`);
}

function parseArgs(argv) {
  const options = {};

  for (let index = 0; index < argv.length; index += 1) {
    const argument = argv[index];

    if (argument === "--help" || argument === "-h") {
      options.help = true;
      continue;
    }

    if (argument === "--list-categories") {
      options.listCategories = true;
      continue;
    }

    if (argument === "--category" || argument === "-c") {
      options.category = readOptionValue(argv, index, argument);
      index += 1;
      continue;
    }

    if (argument.startsWith("--category=")) {
      options.category = argument.slice("--category=".length);
      continue;
    }

    if (argument === "--seed" || argument === "-s") {
      options.seed = readOptionValue(argv, index, argument);
      index += 1;
      continue;
    }

    if (argument.startsWith("--seed=")) {
      options.seed = argument.slice("--seed=".length);
      continue;
    }

    throw new Error(`Nieznana opcja: ${argument}`);
  }

  return options;
}

function readOptionValue(argv, index, optionName) {
  const value = argv[index + 1];

  if (!value || value.startsWith("-")) {
    throw new Error(`Opcja ${optionName} wymaga wartosci.`);
  }

  return value;
}

function main(argv = process.argv.slice(2)) {
  const options = parseArgs(argv);

  if (options.help) {
    printHelp();
    return;
  }

  if (options.listCategories) {
    console.log(listCategories().join("\n"));
    return;
  }

  const proposal = getProposal(options);
  console.log(`[${proposal.category}] ${proposal.text}`);
}

try {
  main();
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
