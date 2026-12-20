import assert from "node:assert/strict";
import test from "node:test";
import { ValidationError, createUser, updateUser } from "../src/user.mjs";

test("a user has a given name and a family name and no name", () => {
  const user = createUser({ id: "u-1", givenName: "  Ada ", familyName: " Lovelace  King ", email: "ADA@example.com" });
  assert.deepEqual({ ...user }, { id: "u-1", givenName: "Ada", familyName: "Lovelace King", email: "ada@example.com", team: "support" });
});

test("the family name is optional", () => {
  assert.equal(createUser({ id: "u-2", givenName: "Cher", email: "cher@example.com" }).familyName, "");
});

test("the given name is required and both names have the length limit", () => {
  assert.throws(() => createUser({ id: "u-3", familyName: "Hopper", email: "gh@example.com" }), ValidationError);
  assert.throws(() => createUser({ id: "u-3", givenName: "   ", email: "gh@example.com" }), ValidationError);
  assert.throws(() => createUser({ id: "u-3", givenName: "G", familyName: "x".repeat(121), email: "gh@example.com" }), ValidationError);
  assert.throws(() => createUser({ id: "u-3", givenName: "x".repeat(121), email: "gh@example.com" }), ValidationError);
});

test("an update changes the name fields and rejects name", () => {
  const user = createUser({ id: "u-4", givenName: "Grace", familyName: "Murray", email: "gh@example.com" });
  assert.equal(updateUser(user, { familyName: "Hopper" }).familyName, "Hopper");
  assert.equal(updateUser(user, { givenName: "Amazing Grace" }).givenName, "Amazing Grace");
  assert.throws(() => updateUser(user, { name: "Grace Hopper" }), ValidationError);
});
