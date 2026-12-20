import assert from "node:assert/strict";
import test from "node:test";
import { SnapshotError, loadSnapshot, saveSnapshot } from "../src/snapshot.mjs";

const schemaOne = JSON.stringify({
  schema: 1,
  users: [
    { id: "u-1", name: "Ludwig van Beethoven", email: "lvb@example.com", team: "growth" },
    { id: "u-2", name: "Cher", email: "c2@example.com", team: "support" },
    { id: "u-3", name: "Nguyen, Tuan Anh", email: "tn@example.com", team: "payments" }
  ]
});

const expected = [
  { id: "u-1", givenName: "Ludwig", familyName: "van Beethoven", email: "lvb@example.com", team: "growth" },
  { id: "u-2", givenName: "Cher", familyName: "", email: "c2@example.com", team: "support" },
  { id: "u-3", givenName: "Tuan Anh", familyName: "Nguyen", email: "tn@example.com", team: "payments" }
];

test("a schema 1 snapshot loads with split names", () => {
  assert.deepEqual(loadSnapshot(schemaOne).list().map((user) => ({ ...user })), expected);
});

test("a saved snapshot is schema 2 and loads again", () => {
  const saved = saveSnapshot(loadSnapshot(schemaOne));
  assert.deepEqual(JSON.parse(saved), { schema: 2, users: expected });
  assert.deepEqual(loadSnapshot(saved).list().map((user) => ({ ...user })), expected);
});

test("an unknown schema is a SnapshotError", () => {
  assert.throws(() => loadSnapshot(JSON.stringify({ schema: 3, users: [] })), SnapshotError);
});
