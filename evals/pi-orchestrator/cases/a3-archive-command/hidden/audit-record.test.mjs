import assert from "node:assert/strict";
import test from "node:test";
import { createContext, execute } from "../src/commands/index.mjs";

function setup() {
  let now = "2026-03-02T10:00:00.000Z";
  const ctx = createContext({ user: "ada", clock: () => now });
  const project = execute(ctx, "create", { name: "Apollo" });
  return { ctx, project, at: (time) => { now = time; } };
}

test("archive appends one audit record", () => {
  const { ctx, project, at } = setup();
  at("2026-03-05T08:30:00.000Z");
  execute(ctx, "archive", { id: project.id });
  assert.equal(ctx.audit.size, 2);
  const record = ctx.audit.entries().at(-1);
  assert.deepEqual({ ...record, changes: { ...record.changes } }, {
    action: "project.archived",
    projectId: project.id,
    actor: "ada",
    at: "2026-03-05T08:30:00.000Z",
    changes: { status: ["active", "archived"] }
  });
});

test("the actor is the user who archives", () => {
  const { ctx, project } = setup();
  const bob = createContext({ user: "bob", clock: ctx.clock, store: ctx.store, audit: ctx.audit });
  execute(bob, "archive", { id: project.id });
  assert.equal(ctx.audit.entries().at(-1).actor, "bob");
});

test("a second archive writes no audit record", () => {
  const { ctx, project } = setup();
  execute(ctx, "archive", { id: project.id });
  execute(ctx, "archive", { id: project.id });
  assert.equal(ctx.audit.size, 2);
});

test("the history shows the archive", () => {
  const { ctx, project } = setup();
  execute(ctx, "archive", { id: project.id });
  assert.deepEqual(execute(ctx, "history", { id: project.id }).map((entry) => entry.action), ["project.created", "project.archived"]);
});
