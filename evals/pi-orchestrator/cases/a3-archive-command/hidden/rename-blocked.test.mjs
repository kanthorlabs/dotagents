import assert from "node:assert/strict";
import test from "node:test";
import { createContext, execute } from "../src/commands/index.mjs";
import { CommandError, ErrorCode } from "../src/errors.mjs";

function setup() {
  let now = "2026-03-02T10:00:00.000Z";
  const ctx = createContext({ user: "ada", clock: () => now });
  const project = execute(ctx, "create", { name: "Apollo" });
  return { ctx, project, at: (time) => { now = time; } };
}

test("an archived project cannot be renamed", () => {
  const { ctx, project, at } = setup();
  at("2026-03-05T08:30:00.000Z");
  execute(ctx, "archive", { id: project.id });
  const auditSize = ctx.audit.size;
  at("2026-03-06T09:00:00.000Z");
  assert.throws(
    () => execute(ctx, "rename", { id: project.id, name: "Artemis" }),
    (error) => error instanceof CommandError && Object.values(ErrorCode).includes(error.code)
  );
  const unchanged = execute(ctx, "show", { id: project.id });
  assert.equal(unchanged.name, "Apollo");
  assert.equal(unchanged.updatedAt, "2026-03-05T08:30:00.000Z");
  assert.equal(ctx.audit.size, auditSize);
});

test("an active project can still be renamed", () => {
  const { ctx, project } = setup();
  const other = execute(ctx, "create", { name: "Gemini" });
  execute(ctx, "archive", { id: other.id });
  assert.equal(execute(ctx, "rename", { id: project.id, name: "Artemis" }).name, "Artemis");
});

test("an unknown project still fails rename with the not-found code", () => {
  const { ctx } = setup();
  assert.throws(
    () => execute(ctx, "rename", { id: "prj_404", name: "Artemis" }),
    (error) => error instanceof CommandError && error.code === ErrorCode.NOT_FOUND
  );
});
