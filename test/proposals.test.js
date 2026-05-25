import assert from "node:assert/strict";
import { describe, it } from "node:test";

import {
  createSeededRandom,
  listCategories,
  pickProposal
} from "../src/proposals.js";

describe("proposal catalog", () => {
  it("lists unique categories in alphabetical order", () => {
    assert.deepEqual(listCategories(), [
      "developer-tools",
      "education",
      "finance",
      "lifestyle",
      "productivity"
    ]);
  });

  it("picks deterministically when seeded", () => {
    const first = pickProposal({ random: createSeededRandom("demo") });
    const second = pickProposal({ random: createSeededRandom("demo") });

    assert.equal(first.id, second.id);
  });

  it("filters proposals by category", () => {
    const proposal = pickProposal({
      category: "developer-tools",
      random: () => 0
    });

    assert.equal(proposal.id, "readme-checkup");
  });

  it("reports available categories for an unknown category", () => {
    assert.throws(
      () => pickProposal({ category: "unknown" }),
      /Available categories: developer-tools, education, finance, lifestyle, productivity/
    );
  });
});
