import assert from "node:assert/strict";
import test from "node:test";
import { createInviteService } from "../src/admin/invite.mjs";
import { importSubscribers } from "../src/newsletter/import.mjs";
import { createUserStore } from "../src/users/store.mjs";
import { validateEmail } from "../src/validation/email.mjs";

test("the default mode accepts plus addressing", () => {
  for (const email of ["ana+news@example.com", "+tag@example.com", "a+b+c@mail.example.org"]) {
    assert.equal(validateEmail(email).valid, true, email);
    assert.equal(validateEmail(email, {}).valid, true, email);
    assert.equal(validateEmail(email, { strict: false }).valid, true, email);
  }
});

test("the default mode still accepts other lenient addresses", () => {
  assert.equal(validateEmail("o'neil@example.com").valid, true);
  assert.equal(validateEmail("ops..team@example.com").valid, true);
  assert.equal(validateEmail("x@example.c").valid, true);
});

test("the admin invite accepts plus addressing", async () => {
  const sent = [];
  const service = createInviteService({
    users: createUserStore(),
    mailer: { send: async (message) => sent.push(message) },
    clock: () => new Date("2026-06-10T12:00:00Z"),
    newId: () => "inv-1"
  });
  const result = await service.invite("lead+tools@partner.example", "editor");
  assert.equal(result.ok, true);
  assert.equal(result.invite.email, "lead+tools@partner.example");
  assert.equal(sent.length, 1);
});

test("the newsletter import accepts plus addressing", () => {
  const result = importSubscribers("email,name\nreader+weekly@example.com,Reader\nplain@example.com,Plain\n");
  assert.deepEqual(
    result.accepted.map((entry) => entry.email),
    ["reader+weekly@example.com", "plain@example.com"]
  );
  assert.deepEqual(result.rejected, []);
});
