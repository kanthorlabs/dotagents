import assert from "node:assert/strict";
import test from "node:test";
import { createServices } from "../src/app.mjs";
import { createContext } from "../src/auth/context.mjs";

const clock = () => Date.parse("2026-03-03T09:00:00.000Z");
const ada = createContext({ userId: "ada", tenantId: "acme" });
const bob = createContext({ userId: "bob", tenantId: "globex" });

function seed() {
  const services = createServices({ clock });
  const { repo } = services;
  const a1 = repo.create(ada, { title: "Prepare invoice batch", tags: ["billing"] });
  const b1 = repo.create(bob, { title: "Prepare invoice export", tags: ["billing"] });
  const a2 = repo.create(ada, { title: "Rotate keys", assignee: "bob" });
  const b2 = repo.create(bob, { title: "Rotate keys", assignee: "bob" });
  return { services, a1, a2, b1, b2 };
}

test("each task records the tenant of its creator", () => {
  const { a1, b1 } = seed();
  assert.equal(a1.tenantId, "acme");
  assert.equal(b1.tenantId, "globex");
});

test("a list shows only the tasks of the user's tenant", () => {
  const { services, a1, a2, b1, b2 } = seed();
  assert.deepEqual(services.repo.list(ada).map((task) => task.id), [a1.id, a2.id]);
  assert.deepEqual(services.repo.list(bob).map((task) => task.id), [b1.id, b2.id]);
});

test("list filters stay inside the tenant", () => {
  const { services, a2 } = seed();
  assert.deepEqual(services.repo.list(ada, { assignee: "bob" }).map((task) => task.id), [a2.id]);
  assert.equal(services.repo.list(ada, { tag: "billing" }).length, 1);
  assert.equal(services.repo.list(ada, { status: "open" }).length, 2);
});

test("a user of a third tenant sees no tasks", () => {
  const { services } = seed();
  const eve = createContext({ userId: "eve", tenantId: "initech" });
  assert.deepEqual(services.repo.list(eve), []);
});
