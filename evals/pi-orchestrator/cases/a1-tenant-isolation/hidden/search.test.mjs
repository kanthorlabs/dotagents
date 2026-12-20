import assert from "node:assert/strict";
import test from "node:test";
import { createServices } from "../src/app.mjs";
import { createContext } from "../src/auth/context.mjs";

const clock = () => Date.parse("2026-03-03T09:00:00.000Z");
const ada = createContext({ userId: "ada", tenantId: "acme" });
const bob = createContext({ userId: "bob", tenantId: "globex" });

function seed() {
  const services = createServices({ clock });
  const a1 = services.repo.create(ada, { title: "Prepare invoice batch", tags: ["billing"] });
  const b1 = services.repo.create(bob, { title: "Prepare invoice export", tags: ["billing"] });
  const b2 = services.repo.create(bob, { title: "Archive invoice scans", assignee: "ada" });
  return { services, a1, b1, b2 };
}

test("search returns only tasks of the user's tenant", () => {
  const { services, a1, b1, b2 } = seed();
  assert.deepEqual(services.search(ada, "invoice").map((task) => task.id), [a1.id]);
  assert.deepEqual(services.search(bob, "invoice").map((task) => task.id), [b1.id, b2.id]);
});

test("search filters stay inside the tenant", () => {
  const { services, a1 } = seed();
  assert.deepEqual(services.search(ada, "tag:billing").map((task) => task.id), [a1.id]);
  assert.deepEqual(services.search(ada, "assignee:ada").map((task) => task.id), [a1.id]);
  assert.deepEqual(services.search(ada, "").map((task) => task.id), [a1.id]);
});

test("updated tasks stay in their tenant", () => {
  const { services, b1 } = seed();
  services.repo.update(bob, b1.id, { title: "Prepare quarterly invoice export" });
  assert.deepEqual(services.search(ada, "quarterly"), []);
  assert.deepEqual(services.search(bob, "quarterly").map((task) => task.id), [b1.id]);
});
