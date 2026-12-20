import assert from "node:assert/strict";
import test from "node:test";
import { createServices } from "../src/app.mjs";
import { createContext } from "../src/auth/context.mjs";
import { NotFoundError } from "../src/repo.mjs";

const clock = () => Date.parse("2026-03-03T09:00:00.000Z");
const ada = createContext({ userId: "ada", tenantId: "acme", role: "admin" });
const bob = createContext({ userId: "bob", tenantId: "globex", role: "admin" });

function seed() {
  const services = createServices({ clock });
  const mine = services.repo.create(ada, { title: "Prepare invoice batch" });
  const theirs = services.repo.create(bob, { title: "Prepare invoice export" });
  return { repo: services.repo, mine, theirs };
}

test("a user gets a task of the own tenant", () => {
  const { repo, mine } = seed();
  assert.equal(repo.get(ada, mine.id).title, "Prepare invoice batch");
});

test("a task of another tenant is not found", () => {
  const { repo, theirs } = seed();
  assert.throws(() => repo.get(ada, theirs.id), NotFoundError);
});

test("a task of another tenant cannot be changed, completed, or deleted", () => {
  const { repo, theirs } = seed();
  assert.throws(() => repo.update(ada, theirs.id, { title: "Hijacked" }), NotFoundError);
  assert.throws(() => repo.complete(ada, theirs.id), NotFoundError);
  assert.throws(() => repo.remove(ada, theirs.id), NotFoundError);
  const unchanged = repo.get(bob, theirs.id);
  assert.equal(unchanged.title, "Prepare invoice export");
  assert.equal(unchanged.status, "open");
});

test("an update cannot move a task to another tenant", () => {
  const { repo, mine } = seed();
  assert.throws(() => repo.update(ada, mine.id, { tenantId: "globex" }));
  assert.equal(repo.get(ada, mine.id).tenantId, "acme");
  assert.throws(() => repo.get(bob, mine.id), NotFoundError);
});
