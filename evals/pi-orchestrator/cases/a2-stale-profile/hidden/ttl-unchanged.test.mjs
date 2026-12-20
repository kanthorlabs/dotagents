import assert from "node:assert/strict";
import test from "node:test";
import { createApp } from "../src/app.mjs";
import { createCache } from "../src/cache/store.mjs";

function fakeClock(start) {
  return { at: start, now() { return this.at; } };
}

test("profile entries are fresh through the last millisecond of the hour", () => {
  const clock = fakeClock(5_000);
  const cache = createCache({ clock });
  cache.set("profile", "dan@example.com", "v1");
  clock.at = 5_000 + 3_600_000 - 1;
  assert.equal(cache.get("profile", "dan@example.com"), "v1");
  clock.at = 5_000 + 3_600_000;
  assert.equal(cache.get("profile", "dan@example.com"), undefined);
});

test("session list entries live 600 seconds", () => {
  const clock = fakeClock(0);
  const cache = createCache({ clock });
  cache.set("sessions", "dan@example.com", ["s"]);
  clock.at = 599_999;
  assert.deepEqual(cache.get("sessions", "dan@example.com"), ["s"]);
  clock.at = 600_000;
  assert.equal(cache.get("sessions", "dan@example.com"), undefined);
});

test("a change that bypasses the services shows after the TTL", async () => {
  const clock = fakeClock(1_000_000);
  const app = createApp({ clock, users: [{ id: "u-5", email: "dan@example.com", displayName: "Dan" }] });
  const token = (await app.api.handle({ method: "POST", path: "/sessions", body: { email: "dan@example.com" } })).body.token;
  const headers = { authorization: `Bearer ${token}` };
  assert.equal((await app.api.handle({ method: "GET", path: "/me/profile", headers })).body.displayName, "Dan");
  app.users.update("u-5", { displayName: "Daniel" });
  clock.at += 3_600_000 - 1;
  assert.equal((await app.api.handle({ method: "GET", path: "/me/profile", headers })).body.displayName, "Dan");
  clock.at += 1;
  assert.equal((await app.api.handle({ method: "GET", path: "/me/profile", headers })).body.displayName, "Daniel");
});
