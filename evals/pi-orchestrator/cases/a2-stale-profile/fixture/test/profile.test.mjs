import assert from "node:assert/strict";
import test from "node:test";
import { createApp } from "../src/app.mjs";

test("shows the profile of the signed-in user", async () => {
  let now = 0;
  const app = createApp({
    clock: { now: () => now },
    users: [{ id: "u-1", email: "bo@example.com", displayName: "Bo" }],
  });
  const signIn = await app.api.handle({ method: "POST", path: "/sessions", body: { email: "bo@example.com" } });
  const headers = { authorization: `Bearer ${signIn.body.token}` };
  const profile = await app.api.handle({ method: "GET", path: "/me/profile", headers });
  assert.equal(profile.status, 200);
  assert.equal(profile.body.displayName, "Bo");
  now += 1000;
  const renamed = await app.api.handle({ method: "PATCH", path: "/me/profile", headers, body: { displayName: "Bo B" } });
  assert.equal(renamed.body.displayName, "Bo B");
});
