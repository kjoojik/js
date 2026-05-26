import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { parseArgs, run } from "../src/cli.js";

function createStreams() {
  return {
    stdoutText: "",
    stderrText: "",
    stdout: {
      write(text) {
        this.owner.stdoutText += text;
      }
    },
    stderr: {
      write(text) {
        this.owner.stderrText += text;
      }
    }
  };
}

function runWithStreams(argv) {
  const streams = createStreams();
  streams.stdout.owner = streams;
  streams.stderr.owner = streams;

  const exitCode = run(argv, streams);

  return {
    exitCode,
    stdout: streams.stdoutText,
    stderr: streams.stderrText
  };
}

describe("parseArgs", () => {
  it("parses known options", () => {
    assert.deepEqual(
      parseArgs(["--focus", "cli", "--effort", "tiny", "--seed", "abc", "--json"]),
      {
        focus: "cli",
        effort: "tiny",
        seed: "abc",
        json: true
      }
    );
  });

  it("rejects missing option values", () => {
    assert.throws(() => parseArgs(["--focus"]), /Missing value/);
  });
});

describe("run", () => {
  it("prints readable text by default", () => {
    const result = runWithStreams(["--focus", "cli", "--effort", "tiny", "--seed", "demo"]);

    assert.equal(result.exitCode, 0);
    assert.match(result.stdout, /^Propozycja:/);
    assert.equal(result.stderr, "");
  });

  it("prints JSON when requested", () => {
    const result = runWithStreams(["--json", "--focus", "data", "--effort", "small"]);
    const parsed = JSON.parse(result.stdout);

    assert.equal(result.exitCode, 0);
    assert.ok(parsed.focus.includes("data"));
  });

  it("returns a non-zero code for invalid arguments", () => {
    const result = runWithStreams(["--unknown"]);

    assert.equal(result.exitCode, 1);
    assert.equal(result.stdout, "");
    assert.match(result.stderr, /Unknown argument/);
  });
});
