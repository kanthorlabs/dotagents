import assert from "node:assert/strict";
import test from "node:test";
import { createContext, execute } from "../src/commands/index.mjs";
import { CommandError, ErrorCode } from "../src/errors.mjs";

test("archive of an unknown project fails with the not-found code", () => {
  const ctx = createContext({ user: "ada", clock: () => "2026-03-02T10:00:00.000Z" });
  execute(ctx, "create", { name: "Apollo" });
  assert.throws(
    () => execute(ctx, "archive", { id: "prj_999" }),
    (error) => error instanceof CommandError && error.code === ErrorCode.NOT_FOUND
  );
  assert.equal(ctx.audit.size, 1);
});

test("archive of a deleted project fails with the not-found code", () => {
  const ctx = createContext({ user: "ada", clock: () => "2026-03-02T10:00:00.000Z" });
  const project = execute(ctx, "create", { name: "Apollo" });
  execute(ctx, "delete", { id: project.id });
  assert.throws(
    () => execute(ctx, "archive", { id: project.id }),
    (error) => error instanceof CommandError && error.code === ErrorCode.NOT_FOUND
  );
});
