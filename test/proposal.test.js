import assert from "node:assert/strict";
import test from "node:test";

import {
  createProposal,
  formatProposal,
  hashSeed,
  normalizeSeed
} from "../src/proposal.js";

test("normalizeSeed trims provided values", () => {
  assert.equal(normalizeSeed("  klient-demo  "), "klient-demo");
});

test("hashSeed returns a stable unsigned integer", () => {
  assert.equal(hashSeed("klient-demo"), hashSeed("klient-demo"));
  assert.equal(Number.isInteger(hashSeed("klient-demo")), true);
  assert.equal(hashSeed("klient-demo") >= 0, true);
});

test("createProposal is deterministic for the same seed", () => {
  const first = createProposal("klient-demo");
  const second = createProposal("klient-demo");

  assert.deepEqual(first, second);
});

test("formatProposal includes the key recommendation sections", () => {
  const output = formatProposal(createProposal("retrospektywa"));

  assert.match(output, /^Propozycja: /);
  assert.match(output, /Problem: /);
  assert.match(output, /Zakres MVP:/);
  assert.match(output, /Pierwszy krok: /);
  assert.match(output, /Rozszerzenie: /);
  assert.match(output, /Seed: retrospektywa/);
});
