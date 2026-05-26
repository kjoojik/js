import assert from "node:assert/strict";
import test from "node:test";

import {
  formatProposal,
  generateProposal,
  getProposals,
  listCategories,
} from "../src/proposal.js";

test("generateProposal returns a repeatable proposal for a seed", () => {
  const first = generateProposal({ seed: "cursor" });
  const second = generateProposal({ seed: "cursor" });

  assert.deepEqual(first, second);
});

test("generateProposal can limit results to a category", () => {
  const proposal = generateProposal({
    category: "technologia",
    seed: "anything",
  });

  assert.equal(proposal.category, "technologia");
});

test("generateProposal rejects unknown categories with available options", () => {
  assert.throws(
    () => generateProposal({ category: "nie-ma-takiej" }),
    /Available categories:/,
  );
});

test("getProposals returns copies, not mutable internal data", () => {
  const [proposal] = getProposals();
  proposal.title = "Changed";

  assert.notEqual(getProposals()[0].title, "Changed");
});

test("listCategories returns sorted unique categories", () => {
  const categories = listCategories();
  const sortedCategories = [...categories].sort();

  assert.deepEqual(categories, sortedCategories);
  assert.equal(new Set(categories).size, categories.length);
});

test("formatProposal includes title, category, and description", () => {
  const proposal = {
    title: "Test",
    category: "sprawdzenie",
    description: "Opis testowy.",
  };

  assert.equal(
    formatProposal(proposal),
    "Propozycja: Test\nKategoria: sprawdzenie\nOpis testowy.",
  );
});
