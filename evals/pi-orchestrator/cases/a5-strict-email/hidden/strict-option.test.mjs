import assert from "node:assert/strict";
import test from "node:test";
import { validateEmail } from "../src/validation/email.mjs";

test("strict mode rejects plus addressing", () => {
  for (const email of ["ana+news@example.com", "+tag@example.com", "ana+@example.com", "a+b+c@mail.example.org"]) {
    assert.equal(validateEmail(email, { strict: true }).valid, false, email);
  }
});

test("strict mode accepts addresses without plus", () => {
  for (const email of ["ana.silva@example.com", "ops_team-2@mail.example.org", "x%y@example.co"]) {
    const result = validateEmail(email, { strict: true });
    assert.equal(result.valid, true, email);
  }
  assert.equal(validateEmail("Ana@Example.COM", { strict: true }).address, "Ana@example.com");
});

test("strict mode keeps its other rules", () => {
  for (const email of ["ana..silva@example.com", "ana.@example.com", "o'neil@example.com", "x@example.c", `${"a".repeat(65)}@example.com`]) {
    assert.equal(validateEmail(email, { strict: true }).valid, false, email);
  }
});
