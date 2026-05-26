import assert from "node:assert/strict";
import test from "node:test";

import {
  categories,
  getProposal,
  hashSeed,
  listCategories,
  normalizeCategory
} from "../src/proposal.js";

test("listCategories returns all configured category names", () => {
  assert.deepEqual(listCategories(), Object.keys(categories));
});

test("normalizeCategory defaults to practical suggestions", () => {
  assert.equal(normalizeCategory(), "praktycznie");
  assert.equal(normalizeCategory(""), "praktycznie");
});

test("normalizeCategory trims and lowercases user input", () => {
  assert.equal(normalizeCategory(" Technologia "), "technologia");
});

test("getProposal returns a suggestion from the requested category", () => {
  const proposal = getProposal({ category: "technologia", seed: "cursor" });

  assert.equal(proposal.category, "technologia");
  assert.ok(categories.technologia.includes(proposal.text));
});

test("getProposal is deterministic when seed is provided", () => {
  assert.deepEqual(
    getProposal({ category: "nauka", seed: "abc" }),
    getProposal({ category: "nauka", seed: "abc" })
  );
});

test("getProposal reports unknown categories", () => {
  assert.throws(
    () => getProposal({ category: "nie-ma" }),
    /Nieznana kategoria "nie-ma"/
  );
});

test("hashSeed produces an unsigned integer", () => {
  const hash = hashSeed("propozycja");

  assert.equal(Number.isInteger(hash), true);
  assert.equal(hash >= 0, true);
});
