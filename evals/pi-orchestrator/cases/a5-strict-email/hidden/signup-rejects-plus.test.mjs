import assert from "node:assert/strict";
import test from "node:test";
import { SignupError } from "../src/signup/errors.mjs";
import { createSignupService } from "../src/signup/service.mjs";
import { createUserStore } from "../src/users/store.mjs";

function setup() {
  const users = createUserStore();
  const sent = [];
  let next = 0;
  const service = createSignupService({
    users,
    mailer: { send: async (message) => sent.push(message) },
    clock: () => new Date("2026-06-10T12:00:00Z"),
    newId: () => `id-${++next}`
  });
  return { users, sent, service };
}

function isEmailError(error) {
  return error instanceof SignupError && error.field === "email";
}

test("the form signup rejects plus addressing", async () => {
  const { users, sent, service } = setup();
  for (const email of ["maria+promo@example.com", "Maria+Shop@Example.org", "+x@example.com", "maria+@example.com"]) {
    await assert.rejects(service.signUp({ email, password: "violet-harbor-93" }), isEmailError);
  }
  assert.equal(users.count(), 0);
  assert.equal(sent.length, 0);
});

test("the provider signup rejects plus addressing", async () => {
  const { users, sent, service } = setup();
  await assert.rejects(
    service.signUpWithProvider({ email: "dev+ci@example.io", emailVerified: true, name: "CI", provider: "gitlab" }),
    isEmailError
  );
  assert.equal(users.count(), 0);
  assert.equal(sent.length, 0);
});

test("addresses without plus still sign up", async () => {
  const { users, service } = setup();
  await service.signUp({ email: "maria.promo@example.com", password: "violet-harbor-93" });
  await service.signUp({ email: "maria_promo-2@example.com", password: "violet-harbor-93" });
  await service.signUpWithProvider({ email: "dev.ci@example.io", emailVerified: true, provider: "gitlab" });
  assert.equal(users.count(), 3);
});
