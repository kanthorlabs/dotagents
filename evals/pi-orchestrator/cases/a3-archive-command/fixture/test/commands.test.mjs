import assert from "node:assert/strict";
import test from "node:test";
import { createContext, execute, listCommands } from "../src/commands/index.mjs";
import { CommandError, ErrorCode } from "../src/errors.mjs";

const clock = () => "2026-03-02T10:00:00.000Z";

test("creates and renames a project", () => {
  const ctx = createContext({ user: "ada", clock });
  const project = execute(ctx, "create", { name: "Apollo" });
  assert.equal(project.id, "prj_001");
  assert.equal(project.status, "active");
  const renamed = execute(ctx, "rename", { id: project.id, name: "Artemis" });
  assert.equal(renamed.name, "Artemis");
  assert.equal(ctx.audit.size, 2);
});

test("shows the history of a deleted project", () => {
  const ctx = createContext({ user: "ada", clock });
  const project = execute(ctx, "create", { name: "Apollo" });
  execute(ctx, "delete", { id: project.id });
  const history = execute(ctx, "history", { id: project.id, limit: 1 });
  assert.deepEqual(history.map((entry) => entry.action), ["project.deleted"]);
});

test("rejects a duplicate name", () => {
  const ctx = createContext({ user: "ada", clock });
  execute(ctx, "create", { name: "Apollo" });
  assert.throws(() => execute(ctx, "create", { name: "apollo" }), (error) => error instanceof CommandError && error.code === ErrorCode.NAME_TAKEN);
});

test("only the owner deletes a project", () => {
  const ctx = createContext({ user: "ada", clock });
  const project = execute(ctx, "create", { name: "Apollo", owner: "bob" });
  assert.throws(() => execute(ctx, "delete", { id: project.id }), (error) => error.code === ErrorCode.NOT_OWNER);
});

test("lists the read commands", () => {
  const names = listCommands().filter((command) => !command.mutating).map((command) => command.name);
  assert.deepEqual(names, ["history", "list", "show"]);
});
