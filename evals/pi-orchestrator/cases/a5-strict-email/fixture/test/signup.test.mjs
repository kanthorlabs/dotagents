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
    clock: () => new Date("2026-05-01T08:00:00Z"),
    newId: () => `u${++next}`
  });
  return { users, sent, service };
}

test("a form signup creates a pending user and sends a verification", async () => {
  const { users, sent, service } = setup();
  const user = await service.signUp({ email: "Lena@Example.com", password: "orange-kite-42" });
  assert.equal(user.email, "Lena@example.com");
  assert.equal(user.status, "pending");
  assert.equal(users.count(), 1);
  assert.deepEqual(sent.map((message) => message.template), ["verify-email"]);
});

test("a second signup with the same address is rejected", async () => {
  const { service } = setup();
  await service.signUp({ email: "lena@example.com", password: "orange-kite-42" });
  await assert.rejects(
    service.signUp({ email: "LENA@example.com", password: "orange-kite-42" }),
    (error) => error instanceof SignupError && error.field === "email"
  );
});

test("a weak password is rejected without a user or an email", async () => {
  const { users, sent, service } = setup();
  for (const password of ["short", "password123", "aaaaaaaaaaaa", "xx-lenamoreau-xx"]) {
    await assert.rejects(
      service.signUp({ email: "lenamoreau@example.com", password }),
      (error) => error instanceof SignupError && error.field === "password"
    );
  }
  assert.equal(users.count(), 0);
  assert.equal(sent.length, 0);
});

test("a provider signup needs a verified address and creates an active user", async () => {
  const { sent, service } = setup();
  await assert.rejects(
    service.signUpWithProvider({ email: "omar@example.com", emailVerified: false, provider: "github" }),
    (error) => error instanceof SignupError && error.field === "email"
  );
  const user = await service.signUpWithProvider({ email: "omar@example.com", emailVerified: true, name: " Omar  K ", provider: "github" });
  assert.equal(user.status, "active");
  assert.equal(user.displayName, "Omar K");
  assert.equal(user.source, "github");
  assert.equal("passwordHash" in user, false);
  assert.deepEqual(sent.map((message) => message.template), ["welcome"]);
});

test("a display name falls back to the local part", async () => {
  const { service } = setup();
  const user = await service.signUp({ email: "kai.berg@example.com", password: "orange-kite-42", displayName: "   " });
  assert.equal(user.displayName, "kai.berg");
  await assert.rejects(
    service.signUp({ email: "kim@example.com", password: "orange-kite-42", displayName: "x".repeat(61) }),
    (error) => error instanceof SignupError && error.field === "displayName"
  );
});
