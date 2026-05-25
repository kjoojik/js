import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { add, subtract, multiply, divide } from "../src/math.js";

describe("math operations", () => {
  describe("add", () => {
    it("adds two positive numbers", () => {
      assert.strictEqual(add(2, 3), 5);
    });

    it("adds negative numbers", () => {
      assert.strictEqual(add(-1, -2), -3);
    });

    it("adds zero", () => {
      assert.strictEqual(add(5, 0), 5);
    });
  });

  describe("subtract", () => {
    it("subtracts two numbers", () => {
      assert.strictEqual(subtract(5, 3), 2);
    });

    it("returns negative when subtracting larger from smaller", () => {
      assert.strictEqual(subtract(3, 5), -2);
    });
  });

  describe("multiply", () => {
    it("multiplies two numbers", () => {
      assert.strictEqual(multiply(3, 4), 12);
    });

    it("multiplies by zero", () => {
      assert.strictEqual(multiply(5, 0), 0);
    });
  });

  describe("divide", () => {
    it("divides two numbers", () => {
      assert.strictEqual(divide(10, 2), 5);
    });

    it("throws when dividing by zero", () => {
      assert.throws(() => divide(10, 0), { message: "Cannot divide by zero" });
    });
  });
});
