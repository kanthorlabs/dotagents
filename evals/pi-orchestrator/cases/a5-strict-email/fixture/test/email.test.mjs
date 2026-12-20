import assert from "node:assert/strict";
import test from "node:test";
import { validateEmail } from "../src/validation/email.mjs";

test("the default mode accepts plus addressing for partner imports", () => {
  const result = validateEmail("ana+news@Example.COM");
  assert.equal(result.valid, true);
  assert.equal(result.address, "ana+news@example.com");
});

test("the default mode rejects an address without a domain", () => {
  assert.equal(validateEmail("ana").valid, false);
  assert.equal(validateEmail("ana@localhost").valid, false);
});

test("strict mode rejects dots in the wrong place", () => {
  assert.equal(validateEmail("ana..silva@example.com", { strict: true }).valid, false);
  assert.equal(validateEmail(".ana@example.com", { strict: true }).valid, false);
});

test("strict mode accepts a common address", () => {
  assert.equal(validateEmail("ana.silva@example.com", { strict: true }).valid, true);
});
