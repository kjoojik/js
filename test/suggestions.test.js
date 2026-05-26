import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { formatSuggestion, generateSuggestion, listFilters } from "../src/suggestions.js";

describe("generateSuggestion", () => {
  it("returns deterministic proposals for the same input", () => {
    const first = generateSuggestion({
      focus: "productivity",
      effort: "small",
      seed: "poranek"
    });
    const second = generateSuggestion({
      focus: "productivity",
      effort: "small",
      seed: "poranek"
    });

    assert.deepEqual(second, first);
  });

  it("honors focus and effort when a direct match exists", () => {
    const suggestion = generateSuggestion({
      focus: "cli",
      effort: "tiny",
      seed: "retro"
    });

    assert.equal(suggestion.effort, "tiny");
    assert.ok(suggestion.focus.includes("cli"));
  });

  it("falls back to focus when effort has no exact match", () => {
    const suggestion = generateSuggestion({
      focus: "frontend",
      effort: "tiny",
      seed: "fallback"
    });

    assert.ok(suggestion.focus.includes("frontend"));
    assert.equal(suggestion.requested.effort, "tiny");
  });

  it("rejects unsupported filters", () => {
    assert.throws(
      () => generateSuggestion({ focus: "backend" }),
      /Unsupported focus/
    );
    assert.throws(
      () => generateSuggestion({ effort: "huge" }),
      /Unsupported effort/
    );
  });
});

describe("formatSuggestion", () => {
  it("prints the proposal with numbered MVP items", () => {
    const suggestion = generateSuggestion({
      focus: "learning",
      effort: "small",
      seed: "format"
    });
    const output = formatSuggestion(suggestion);

    assert.match(output, /^Propozycja:/);
    assert.match(output, /MVP:\n1\. /);
    assert.match(output, /Pierwszy krok:/);
  });
});

describe("listFilters", () => {
  it("returns copies of supported filter lists", () => {
    const filters = listFilters();
    filters.focus.push("mutated");

    assert.equal(listFilters().focus.includes("mutated"), false);
  });
});
