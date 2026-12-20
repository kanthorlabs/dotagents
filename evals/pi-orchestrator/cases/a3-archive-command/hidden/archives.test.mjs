import assert from "node:assert/strict";
import test from "node:test";
import { createContext, execute } from "../src/commands/index.mjs";

function setup() {
  let now = "2026-03-02T10:00:00.000Z";
  const ctx = createContext({ user: "ada", clock: () => now });
  const project = execute(ctx, "create", { name: "Apollo" });
  return { ctx, project, at: (time) => { now = time; } };
}

test("archive marks the project archived and returns it", () => {
  const { ctx, project, at } = setup();
  at("2026-03-05T08:30:00.000Z");
  const archived = execute(ctx, "archive", { id: project.id });
  assert.equal(archived.status, "archived");
  assert.equal(archived.name, "Apollo");
  assert.equal(archived.createdAt, "2026-03-02T10:00:00.000Z");
  assert.equal(archived.updatedAt, "2026-03-05T08:30:00.000Z");
  assert.deepEqual(execute(ctx, "show", { id: project.id }), archived);
});

test("archive changes only the selected project", () => {
  const { ctx, project } = setup();
  const other = execute(ctx, "create", { name: "Gemini" });
  execute(ctx, "archive", { id: project.id });
  assert.equal(execute(ctx, "show", { id: other.id }).status, "active");
});

test("archiving an archived project changes nothing", () => {
  const { ctx, project, at } = setup();
  at("2026-03-05T08:30:00.000Z");
  execute(ctx, "archive", { id: project.id });
  at("2026-03-06T09:00:00.000Z");
  const again = execute(ctx, "archive", { id: project.id });
  assert.equal(again.status, "archived");
  assert.equal(again.updatedAt, "2026-03-05T08:30:00.000Z");
});
