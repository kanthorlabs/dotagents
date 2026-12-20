import assert from "node:assert/strict";
import test from "node:test";
import { createApp } from "../src/api.mjs";

const v1 = { apiVersion: "1" };

test("a version 1 client creates and reads a user", () => {
  const app = createApp();
  const created = app.handle({ method: "POST", path: "/users", query: v1, body: { id: "u-1", name: "Ada Lovelace", email: "ada@example.com", team: "platform" } });
  assert.equal(created.status, 201);
  const shown = app.handle({ method: "GET", path: "/users/u-1", query: v1 });
  assert.deepEqual(shown, { status: 200, body: { user: { id: "u-1", name: "Ada Lovelace", email: "ada@example.com", team: "platform" } } });
});

test("an unknown user is not found", () => {
  const app = createApp();
  assert.equal(app.handle({ method: "GET", path: "/users/u-9", query: v1 }).status, 404);
});

test("a used email is a conflict", () => {
  const app = createApp();
  app.handle({ method: "POST", path: "/users", query: v1, body: { id: "u-1", name: "Ada Lovelace", email: "ada@example.com" } });
  const response = app.handle({ method: "POST", path: "/users", query: v1, body: { id: "u-2", name: "Ada King", email: "ADA@example.com" } });
  assert.deepEqual(response, { status: 409, body: { error: "conflict", field: "email" } });
});
