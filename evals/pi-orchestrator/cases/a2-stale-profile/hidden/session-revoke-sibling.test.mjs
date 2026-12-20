import assert from "node:assert/strict";
import test from "node:test";
import { createApp } from "../src/app.mjs";

function setup(users) {
  const clock = { at: 1_700_000_000_000, now() { return this.at; } };
  const app = createApp({ clock, users });
  const call = (method, path, token, body) =>
    app.api.handle({ method, path, headers: token ? { authorization: `Bearer ${token}` } : {}, body });
  const signIn = async (email, device) => (await call("POST", "/sessions", null, { email, device })).body.token;
  return { clock, call, signIn };
}

test("a revoked session leaves the session list at once", async () => {
  const { clock, call, signIn } = setup([{ id: "u-4", email: "Cara.Diaz@Example.com", displayName: "Cara" }]);
  const laptop = await signIn("cara.diaz@example.com", "laptop");
  clock.at += 1_000;
  const phone = await signIn("Cara.Diaz@Example.com", "phone");
  const before = await call("GET", "/me/sessions", laptop);
  assert.deepEqual(before.body.map((session) => session.device), ["laptop", "phone"]);
  clock.at += 1_000;
  const phoneId = before.body[1].id;
  assert.equal((await call("DELETE", `/me/sessions/${phoneId}`, laptop)).status, 200);
  const after = await call("GET", "/me/sessions", laptop);
  assert.deepEqual(after.body.map((session) => session.device), ["laptop"]);
  assert.equal((await call("GET", "/me/profile", phone)).status, 401);
});

test("a new sign-in appears in the session list at once", async () => {
  const { clock, call, signIn } = setup([{ id: "u-4", email: "Cara.Diaz@Example.com", displayName: "Cara" }]);
  const laptop = await signIn("CARA.DIAZ@EXAMPLE.COM", "laptop");
  assert.equal((await call("GET", "/me/sessions", laptop)).body.length, 1);
  clock.at += 1_000;
  await signIn("cara.diaz@example.com", "tablet");
  const list = await call("GET", "/me/sessions", laptop);
  assert.deepEqual(list.body.map((session) => session.device), ["laptop", "tablet"]);
});
