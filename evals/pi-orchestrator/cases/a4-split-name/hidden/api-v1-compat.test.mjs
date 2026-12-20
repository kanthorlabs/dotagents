import assert from "node:assert/strict";
import test from "node:test";
import { createApp } from "../src/api.mjs";

const v1 = { apiVersion: "1" };
const seed = [
  { id: "u-1", givenName: "Ludwig", familyName: "van Beethoven", email: "lvb@example.com", team: "growth" },
  { id: "u-2", givenName: "Cher", email: "c2@example.com" }
];

test("a version 1 client reads the display name", () => {
  const app = createApp({ users: seed });
  assert.deepEqual(app.handle({ method: "GET", path: "/users/u-1", query: v1 }).body.user, {
    id: "u-1", name: "Ludwig van Beethoven", email: "lvb@example.com", team: "growth"
  });
  assert.deepEqual(app.handle({ method: "GET", path: "/users/u-2", query: v1 }).body.user, {
    id: "u-2", name: "Cher", email: "c2@example.com", team: "support"
  });
});

test("a version 1 create splits the name", () => {
  const app = createApp();
  const created = app.handle({ method: "POST", path: "/users", query: v1, body: { id: "u-7", name: "Jean de La Fontaine", email: "jdlf@example.com" } });
  assert.deepEqual(created, { status: 201, body: { user: { id: "u-7", name: "Jean de La Fontaine", email: "jdlf@example.com", team: "support" } } });
  const stored = app.handle({ method: "GET", path: "/users/u-7" }).body.user;
  assert.equal(stored.givenName, "Jean");
  assert.equal(stored.familyName, "de La Fontaine");
});

test("a version 1 update splits the name", () => {
  const app = createApp({ users: seed });
  const updated = app.handle({ method: "PATCH", path: "/users/u-2", query: v1, body: { name: "Nguyen, Tuan Anh" } });
  assert.deepEqual(updated.body.user, { id: "u-2", name: "Tuan Anh Nguyen", email: "c2@example.com", team: "support" });
  const stored = app.handle({ method: "GET", path: "/users/u-2" }).body.user;
  assert.deepEqual([stored.givenName, stored.familyName], ["Tuan Anh", "Nguyen"]);
});

test("the version 1 list and search keep the name shape", () => {
  const app = createApp({ users: seed });
  assert.deepEqual(app.handle({ method: "GET", path: "/users", query: { ...v1, q: "ludwig" } }).body.users, [
    { id: "u-1", name: "Ludwig van Beethoven", email: "lvb@example.com", team: "growth" }
  ]);
  assert.deepEqual(app.handle({ method: "GET", path: "/users", query: v1 }).body.users.map((user) => user.name), ["Ludwig van Beethoven", "Cher"]);
});
