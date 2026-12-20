import assert from "node:assert/strict";
import test from "node:test";
import { createApp } from "../src/app.mjs";

function setup(users) {
  const clock = { at: 1_700_000_000_000, now() { return this.at; } };
  const app = createApp({ clock, users });
  const call = (method, path, token, body) =>
    app.api.handle({ method, path, headers: token ? { authorization: `Bearer ${token}` } : {}, body });
  const signIn = async (email) => (await call("POST", "/sessions", null, { email })).body.token;
  return { clock, call, signIn };
}

test("the profile page shows the new email after a change", async () => {
  const { clock, call, signIn } = setup([{ id: "u-1", email: "Ana.Lima@Example.com", displayName: "Ana" }]);
  const token = await signIn("Ana.Lima@Example.com");
  assert.equal((await call("GET", "/me/profile", token)).body.email, "Ana.Lima@Example.com");
  clock.at += 60_000;
  const changed = await call("PUT", "/me/email", token, { email: "ana.l@newmail.example" });
  assert.equal(changed.status, 200);
  clock.at += 1_000;
  const page = await call("GET", "/me/profile", token);
  assert.equal(page.body.email, "ana.l@newmail.example");
  assert.equal(page.body.version, 2);
});

test("a new sign-in with the new email shows the new email", async () => {
  const { clock, call, signIn } = setup([{ id: "u-1", email: "Ana.Lima@Example.com", displayName: "Ana" }]);
  const token = await signIn("Ana.Lima@Example.com");
  await call("GET", "/me/profile", token);
  await call("PUT", "/me/email", token, { email: "ana.l@newmail.example" });
  clock.at += 5_000;
  assert.equal((await call("POST", "/sessions", null, { email: "Ana.Lima@Example.com" })).status, 401);
  const fresh = await signIn("ana.l@newmail.example");
  assert.equal((await call("GET", "/me/profile", fresh)).body.email, "ana.l@newmail.example");
  assert.equal((await call("GET", "/me/profile", token)).body.email, "ana.l@newmail.example");
});

test("the profile page shows a new display name", async () => {
  const { clock, call, signIn } = setup([{ id: "u-1", email: "Ana.Lima@Example.com", displayName: "Ana" }]);
  const token = await signIn("Ana.Lima@Example.com");
  await call("GET", "/me/profile", token);
  clock.at += 1_000;
  await call("PATCH", "/me/profile", token, { displayName: "Ana Lima" });
  assert.equal((await call("GET", "/me/profile", token)).body.displayName, "Ana Lima");
});
