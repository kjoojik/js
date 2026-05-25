import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { greet } from "../src/index.js";

describe("greet", () => {
  it("greets the default recipient", () => {
    assert.equal(greet(), "Hello, world!");
  });

  it("normalizes blank input", () => {
    assert.equal(greet("   "), "Hello, world!");
  });

  it("greets a named recipient", () => {
    assert.equal(greet("Cursor"), "Hello, Cursor!");
  });
});
