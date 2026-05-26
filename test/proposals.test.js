import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { formatProposal, getProposal, listCategories } from "../src/proposals.js";

describe("proposal catalog", () => {
  it("lists unique categories alphabetically", () => {
    assert.deepEqual(listCategories(), [
      "automation",
      "developer-tools",
      "personal-data",
      "productivity"
    ]);
  });

  it("returns a stable proposal for the same seed", () => {
    const first = getProposal({ seed: "stable-choice" });
    const second = getProposal({ seed: "stable-choice" });

    assert.equal(first.id, second.id);
  });

  it("filters proposals by category", () => {
    const proposal = getProposal({
      category: " Automation ",
      seed: "anything"
    });

    assert.equal(proposal.category, "automation");
  });

  it("explains valid categories for an unknown category", () => {
    assert.throws(
      () => getProposal({ category: "games" }),
      /Unknown category "games".*automation.*productivity/
    );
  });
});

describe("formatProposal", () => {
  it("renders a readable proposal with implementation steps", () => {
    const output = formatProposal(getProposal({ category: "productivity", seed: "focus" }));

    assert.match(output, /Focus Pulse/);
    assert.match(output, /MVP:\n- Ask for one goal/);
    assert.match(output, /Stretch ideas:\n- Add weekly stats/);
    assert.match(output, /Tags: cli, local-first, productivity/);
  });
});
