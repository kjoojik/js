#!/usr/bin/env node

import {
  formatProposal,
  listCategories,
  pickProposal,
  PROPOSALS,
} from "./proposals.js";

export function parseArgs(argv) {
  const options = {
    category: undefined,
    json: false,
    listCategories: false,
    seed: undefined,
    help: false,
  };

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

    if (arg === "--list-categories") {
      options.listCategories = true;
      continue;
    }

    if (arg === "--seed") {
      options.seed = readValue(argv, index, arg);
      index += 1;
      continue;
    }

    if (arg.startsWith("--seed=")) {
      options.seed = arg.slice("--seed=".length);
      continue;
    }

    if (arg === "--category") {
      options.category = readValue(argv, index, arg);
      index += 1;
      continue;
    }

    if (arg.startsWith("--category=")) {
      options.category = arg.slice("--category=".length);
      continue;
    }

    throw new Error(`Nieznany argument: ${arg}`);
  }

  return options;
}

export function run(argv, stdout = process.stdout, stderr = process.stderr) {
  try {
    const options = parseArgs(argv);

    if (options.help) {
      stdout.write(`${helpText()}\n`);
      return 0;
    }

    if (options.listCategories) {
      stdout.write(`${listCategories().join("\n")}\n`);
      return 0;
    }

    const proposal = pickProposal({
      category: options.category,
      seed: options.seed,
    });

    if (options.json) {
      stdout.write(`${JSON.stringify(proposal, null, 2)}\n`);
      return 0;
    }

    stdout.write(`${formatProposal(proposal)}\n`);
    return 0;
  } catch (error) {
    stderr.write(`${error.message}\n\n${helpText()}\n`);
    return 1;
  }
}

function readValue(argv, index, optionName) {
  const value = argv[index + 1];

  if (!value || value.startsWith("--")) {
    throw new Error(`Brak wartosci dla ${optionName}`);
  }

  return value;
}

function helpText() {
  return [
    "Uzycie: zaproponuj-cos [opcje]",
    "",
    "Opcje:",
    "  --seed <tekst>          wybierz propozycje deterministycznie",
    "  --category <nazwa>      ogranicz wybor do kategorii",
    "  --list-categories       wypisz dostepne kategorie",
    "  --json                  wypisz wynik jako JSON",
    "  --help, -h              pokaz pomoc",
    "",
    `Kategorie: ${listCategories(PROPOSALS).join(", ")}`,
  ].join("\n");
}

if (import.meta.url === `file://${process.argv[1]}`) {
  process.exitCode = run(process.argv.slice(2));
}
