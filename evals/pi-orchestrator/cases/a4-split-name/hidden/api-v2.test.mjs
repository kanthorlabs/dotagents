import assert from "node:assert/strict";
import test from "node:test";
import { createApp } from "../src/api.mjs";

const seed = [
  { id: "u-1", givenName: "Ludwig", familyName: "van Beethoven", email: "lvb@example.com", team: "growth" },
  { id: "u-2", givenName: "Cher", email: "c2@example.com" }
];

test("a request without apiVersion gets version 2 users", () => {
  const app = createApp({ users: seed });
  assert.deepEqual(app.handle({ method: "GET", path: "/users/u-1" }), {
    status: 200,
    body: { user: { id: "u-1", givenName: "Ludwig", familyName: "van Beethoven", email: "lvb@example.com", team: "growth" } }
  });
  assert.deepEqual(app.handle({ method: "GET", path: "/users/u-2", query: { apiVersion: "2" } }).body.user, {
    id: "u-2", givenName: "Cher", familyName: "", email: "c2@example.com", team: "support"
  });
});

test("a version 2 client creates and updates with the name fields", () => {
  const app = createApp();
  const created = app.handle({ method: "POST", path: "/users", body: { id: "u-5", givenName: "Grace", familyName: "Murray", email: "gh@example.com", team: "platform" } });
  assert.equal(created.status, 201);
  assert.deepEqual(created.body.user, { id: "u-5", givenName: "Grace", familyName: "Murray", email: "gh@example.com", team: "platform" });
  const updated = app.handle({ method: "PATCH", path: "/users/u-5", body: { familyName: "Hopper" } });
  assert.equal(updated.body.user.familyName, "Hopper");
});

test("a version 2 body with name is invalid", () => {
  const app = createApp();
  const response = app.handle({ method: "POST", path: "/users", body: { id: "u-6", name: "Alan Turing", givenName: "Alan", email: "at@example.com" } });
  assert.deepEqual(response, { status: 400, body: { error: "invalid", field: "name" } });
  assert.equal(app.directory.size, 0);
});

test("the list and search routes return version 2 users", () => {
  const app = createApp({ users: seed });
  assert.deepEqual(app.handle({ method: "GET", path: "/users" }).body.users.map((user) => Object.keys(user).sort()), [
    ["email", "familyName", "givenName", "id", "team"],
    ["email", "familyName", "givenName", "id", "team"]
  ]);
  assert.deepEqual(app.handle({ method: "GET", path: "/users", query: { q: "cher" } }).body.users, [
    { id: "u-2", givenName: "Cher", familyName: "", email: "c2@example.com", team: "support" }
  ]);
});

test("an unknown version is rejected", () => {
  const app = createApp({ users: seed });
  assert.equal(app.handle({ method: "GET", path: "/users/u-1", query: { apiVersion: "3" } }).status, 400);
});
