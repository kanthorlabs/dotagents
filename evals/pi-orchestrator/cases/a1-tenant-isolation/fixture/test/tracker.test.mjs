import assert from "node:assert/strict";
import test from "node:test";
import { createServices } from "../src/app.mjs";
import { createContext, ForbiddenError } from "../src/auth/context.mjs";
import { NotFoundError } from "../src/repo.mjs";

const clock = () => Date.parse("2026-03-03T09:00:00.000Z");
const ada = createContext({ userId: "ada", tenantId: "acme" });

test("creates and lists tasks", () => {
  const { repo } = createServices({ clock });
  repo.create(ada, { title: "Write release notes" });
  repo.create(ada, { title: "Fix login", tags: ["bug"] });
  assert.deepEqual(repo.list(ada).map((task) => task.title), ["Write release notes", "Fix login"]);
  assert.equal(repo.list(ada, { tag: "bug" }).length, 1);
});

test("an unknown task is not found", () => {
  const { repo } = createServices({ clock });
  assert.throws(() => repo.get(ada, "T-0999"), NotFoundError);
});

test("a viewer cannot create tasks", () => {
  const { repo } = createServices({ clock });
  const viewer = createContext({ userId: "vic", tenantId: "acme", role: "viewer" });
  assert.throws(() => repo.create(viewer, { title: "Nope" }), ForbiddenError);
});

test("search finds tasks by title words", () => {
  const services = createServices({ clock });
  services.repo.create(ada, { title: "Fix login redirect" });
  services.repo.create(ada, { title: "Write docs" });
  assert.deepEqual(services.search(ada, "login").map((task) => task.title), ["Fix login redirect"]);
});

test("the cli lists tasks with totals", () => {
  const services = createServices({ clock });
  services.repo.create(ada, { title: "Fix login" });
  const output = services.run(ada, ["list"]);
  assert.match(output, /T-0001\s+open\s+ada\s+Fix login/);
  assert.match(output, /Totals: 1 open, 0 in progress, 0 done/);
});
