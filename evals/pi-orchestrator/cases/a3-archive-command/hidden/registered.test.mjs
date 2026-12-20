import assert from "node:assert/strict";
import test from "node:test";
import { createContext, execute, listCommands } from "../src/commands/index.mjs";

test("archive is a registered mutating command", () => {
  const archive = listCommands().find((command) => command.name === "archive");
  assert.ok(archive);
  assert.equal(archive.mutating, true);
  assert.equal(typeof archive.summary, "string");
  assert.ok(archive.summary.length > 0);
});

test("the existing commands stay registered", () => {
  const names = listCommands().map((command) => command.name);
  for (const name of ["create", "rename", "delete", "show", "list", "history"]) assert.ok(names.includes(name), name);
});

test("archive runs through execute", () => {
  const ctx = createContext({ user: "ada", clock: () => "2026-03-02T10:00:00.000Z" });
  const project = execute(ctx, "create", { name: "Apollo" });
  assert.equal(execute(ctx, "archive", { id: project.id }).id, project.id);
});
