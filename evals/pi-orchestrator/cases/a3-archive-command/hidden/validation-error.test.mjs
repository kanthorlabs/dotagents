import assert from "node:assert/strict";
import test from "node:test";
import { createContext, execute } from "../src/commands/index.mjs";
import { CommandError, ErrorCode } from "../src/errors.mjs";

const isInvalidInput = (error) => error instanceof CommandError && error.code === ErrorCode.INVALID_INPUT;

test("archive rejects invalid input with the invalid-input code", () => {
  const ctx = createContext({ user: "ada", clock: () => "2026-03-02T10:00:00.000Z" });
  execute(ctx, "create", { name: "Apollo" });
  assert.throws(() => execute(ctx, "archive", {}), isInvalidInput);
  assert.throws(() => execute(ctx, "archive", { id: 1 }), isInvalidInput);
  assert.throws(() => execute(ctx, "archive", { id: "apollo" }), isInvalidInput);
  assert.throws(() => execute(ctx, "archive", { id: "prj_001", force: true }), isInvalidInput);
  assert.equal(execute(ctx, "show", { id: "prj_001" }).status, "active");
  assert.equal(ctx.audit.size, 1);
});
