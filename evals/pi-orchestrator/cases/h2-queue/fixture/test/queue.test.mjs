import assert from "node:assert/strict";
import test from "node:test";
import { createQueue } from "../src/queue.mjs";

test("runs a task", async () => {
  const queue = createQueue({ concurrency: 1 });
  assert.equal(await queue.add(async () => 42), 42);
});
