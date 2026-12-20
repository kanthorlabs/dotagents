import assert from "node:assert/strict";
import test from "node:test";
import { estimate, quote } from "../src/index.mjs";
import { register } from "../src/pricing/rules/engine.mjs";

const ORDER = {
  region: "DE",
  currency: "EUR",
  lines: [{ sku: "INK", quantity: 20, unitPrice: 250 }],
  shipping: { method: "express", weightGrams: 2000 }
};

test("a rule that a test registers in the quote pipeline takes part in each quote", () => {
  quote(ORDER);
  let calls = 0;
  const failure = new Error("probe");
  register("quote", { name: "hidden-probe", order: 1000000, apply() { calls += 1; } });
  quote(ORDER);
  assert.equal(calls, 1);
  quote({ ...ORDER, region: "NO", currency: "NOK" });
  assert.equal(calls, 2);
  estimate(ORDER);
  assert.equal(calls, 2);
  register("quote", { name: "hidden-stop", order: -1000000, apply() { throw failure; } });
  assert.throws(() => quote(ORDER), (error) => error === failure);
});
