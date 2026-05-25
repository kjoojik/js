import test from "node:test";
import assert from "node:assert/strict";

import { formatProposal, getProposals, pickProposal } from "../src/proposals.js";

test("getProposals returns a defensive copy", () => {
  const proposals = getProposals();

  proposals.pop();

  assert.equal(getProposals().length, 5);
});

test("pickProposal uses the provided random source", () => {
  const first = pickProposal(() => 0);
  const last = pickProposal(() => 0.999999);

  assert.equal(first.title, "Dziennik mikro-nawykow");
  assert.equal(last.title, "Losowy prompt kreatywny");
});

test("pickProposal rejects non-function random values", () => {
  assert.throws(() => pickProposal("not a function"), {
    name: "TypeError",
    message: "random must be a function"
  });
});

test("formatProposal renders all important fields", () => {
  const output = formatProposal({
    title: "Test",
    description: "Opis",
    why: "Powod"
  });

  assert.match(output, /Propozycja: Test/);
  assert.match(output, /Opis/);
  assert.match(output, /Dlaczego warto: Powod/);
});
