import assert from "node:assert/strict";
import { test } from "node:test";

import {
  buildProposal,
  formatProposal,
  normalizeTopic,
  selectProposal
} from "../src/proposal.js";

test("normalizes empty and spaced topics", () => {
  assert.equal(normalizeTopic(), "");
  assert.equal(normalizeTopic("  Developer   Tooling  "), "developer tooling");
});

test("selects a proposal by keyword", () => {
  const proposal = selectProposal("testing workflow");

  assert.equal(proposal.title, "Add a focused regression test suite");
});

test("falls back when no keyword matches", () => {
  const proposal = selectProposal("gardening");

  assert.equal(proposal.title, "Build a tiny proposal generator");
});

test("formats a complete proposal", () => {
  const output = formatProposal(
    {
      title: "Example",
      reason: "It is useful.",
      firstStep: "Start small.",
      metric: "It works."
    },
    " Demo "
  );

  assert.equal(
    output,
    [
      'Proposal for "demo"',
      "Title: Example",
      "Why: It is useful.",
      "First step: Start small.",
      "Success metric: It works."
    ].join("\n")
  );
});

test("builds proposal output from a topic", () => {
  const output = buildProposal("docs");

  assert.match(output, /Proposal for "docs"/);
  assert.match(output, /Improve the project onboarding guide/);
});
