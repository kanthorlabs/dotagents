import assert from "node:assert/strict";
import test from "node:test";
import { Amount, formatCents, parseCents } from "../src/lib/money.mjs";

test("parses and formats amounts", () => {
  assert.equal(parseCents("19.99"), 1999);
  assert.equal(parseCents("7"), 700);
  assert.equal(parseCents("0.5"), 50);
  assert.equal(formatCents(1999), "19.99");
  assert.equal(formatCents(5), "0.05");
});

test("rejects malformed amounts", () => {
  assert.throws(() => parseCents("1.999"));
  assert.throws(() => parseCents("abc"));
});

test("adds whole amounts", () => {
  const total = Amount.sum([Amount.parse("1.10"), Amount.parse("2.20")]);
  assert.equal(total.cents(), 330);
});
