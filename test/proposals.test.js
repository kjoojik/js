import test from "node:test";
import assert from "node:assert/strict";

import { formatProposal, listCategories, pickProposal } from "../src/proposals.js";
import { parseArgs, run } from "../src/cli.js";

test("listCategories returns sorted unique categories", () => {
  assert.deepEqual(listCategories(), [
    "automatyzacja",
    "frontend",
    "narzedzia",
    "nauka",
    "produktywnosc",
  ]);
});

test("pickProposal is deterministic for the same seed", () => {
  const first = pickProposal({ seed: "demo" });
  const second = pickProposal({ seed: "demo" });

  assert.equal(first.title, second.title);
});

test("pickProposal limits results to a category", () => {
  const proposal = pickProposal({ category: "frontend", seed: "demo" });

  assert.equal(proposal.category, "frontend");
});

test("pickProposal fails for an unknown category", () => {
  assert.throws(
    () => pickProposal({ category: "brak", seed: "demo" }),
    /Brak propozycji dla kategorii: brak/,
  );
});

test("formatProposal includes the core proposal sections", () => {
  const output = formatProposal(pickProposal({ seed: "demo" }));

  assert.match(output, /Propozycja:/);
  assert.match(output, /MVP:/);
  assert.match(output, /Pierwszy krok:/);
  assert.match(output, /Rozszerzenie:/);
});

test("parseArgs supports long options with values", () => {
  assert.deepEqual(parseArgs(["--seed", "abc", "--category=frontend", "--json"]), {
    category: "frontend",
    json: true,
    listCategories: false,
    seed: "abc",
    help: false,
  });
});

test("run writes JSON output", () => {
  const stdout = createWritable();
  const stderr = createWritable();
  const exitCode = run(["--seed", "demo", "--json"], stdout, stderr);

  assert.equal(exitCode, 0);
  assert.equal(stderr.output, "");
  assert.doesNotThrow(() => JSON.parse(stdout.output));
});

test("run reports invalid arguments", () => {
  const stdout = createWritable();
  const stderr = createWritable();
  const exitCode = run(["--unknown"], stdout, stderr);

  assert.equal(exitCode, 1);
  assert.equal(stdout.output, "");
  assert.match(stderr.output, /Nieznany argument: --unknown/);
});

function createWritable() {
  return {
    output: "",
    write(chunk) {
      this.output += chunk;
    },
  };
}
