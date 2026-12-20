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

test("a change on one device shows on a device that signed in with other letter case", async () => {
  const { clock, call, signIn } = setup([{ id: "u-2", email: "Ben.Ortiz@Example.COM", displayName: "Ben" }]);
  const laptop = await signIn("ben.ortiz@example.com");
  const phone = await signIn("  BEN.ORTIZ@EXAMPLE.COM ");
  await call("GET", "/me/profile", laptop);
  await call("GET", "/me/profile", phone);
  clock.at += 30_000;
  await call("PUT", "/me/email", laptop, { email: "ben@work.example" });
  clock.at += 1;
  assert.equal((await call("GET", "/me/profile", phone)).body.email, "ben@work.example");
  assert.equal((await call("GET", "/me/profile", laptop)).body.email, "ben@work.example");
});

test("a mixed-case new address stays fresh after later changes", async () => {
  const { clock, call, signIn } = setup([{ id: "u-2", email: "ben@example.com", displayName: "Ben" }]);
  const first = await signIn("ben@example.com");
  await call("PUT", "/me/email", first, { email: "Ben.O@Work.Example" });
  const second = await signIn("ben.o@work.example");
  assert.equal((await call("GET", "/me/profile", second)).body.email, "Ben.O@Work.Example");
  clock.at += 10_000;
  await call("PATCH", "/me/profile", second, { timezone: "Europe/Madrid" });
  clock.at += 10_000;
  const page = await call("GET", "/me/profile", second);
  assert.equal(page.body.timezone, "Europe/Madrid");
  assert.equal(page.body.email, "Ben.O@Work.Example");
});

test("an email change only conflicts with another user", async () => {
  const { call, signIn } = setup([
    { id: "u-2", email: "Ben.Ortiz@Example.COM", displayName: "Ben" },
    { id: "u-3", email: "eve@example.com", displayName: "Eve" },
  ]);
  const token = await signIn("ben.ortiz@example.com");
  assert.equal((await call("PUT", "/me/email", token, { email: "EVE@example.com" })).status, 409);
  assert.equal((await call("PUT", "/me/email", token, { email: "BEN.ORTIZ@example.com" })).status, 200);
  assert.equal((await call("GET", "/me/profile", token)).body.email, "BEN.ORTIZ@example.com");
});
