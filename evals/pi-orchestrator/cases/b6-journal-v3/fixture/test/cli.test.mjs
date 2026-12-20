import assert from "node:assert/strict";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { compactReport } from "../src/cli/compact.mjs";
import { deadReport } from "../src/cli/dead.mjs";
import { run, usage } from "../src/cli/main.mjs";
import { requeueReport } from "../src/cli/requeue.mjs";
import { statsReport } from "../src/cli/stats.mjs";
import { createQueue } from "../src/queue/queue.mjs";
import { createClock } from "../src/sched/clock.mjs";
import { open } from "../src/store/index.mjs";
import { createDiskIo, createMemoryIo } from "../src/store/io.mjs";

test("the stats command prints one line for each state", () => {
  const io = createMemoryIo();
  const queue = createQueue({ clock: createClock(0), store: open("q", io) });
  queue.enqueue({ id: "a" });
  queue.enqueue({ id: "b" });
  queue.ack(queue.lease("w-1"));
  const lines = statsReport("q", io).split("\n");
  assert.equal(lines[0], "ready          1");
  assert.ok(lines.includes("leased         0"));
  assert.ok(lines.includes("done           1"));
  assert.deepEqual(lines.slice(-2), ["total          2", ""]);
});

test("the dead command prints the dead jobs", () => {
  const io = createMemoryIo();
  const clock = createClock(40);
  const queue = createQueue({ clock, store: open("q", io), policy: { maxAttempts: 1, baseMs: 1, factor: 1, capMs: 1 } });
  queue.enqueue({ id: "a" });
  queue.nack(queue.lease("w-1"), "bad input");
  assert.equal(deadReport("q", io), "a\t1\t40\tbad input\n");
  assert.equal(requeueReport("q", io), "requeued a\n");
  assert.equal(compactReport("q", io), "compacted 1 jobs\n");
  assert.equal(open("q", io).get("a").state, "ready");
});

test("the main command selects a command by name", () => {
  const io = createMemoryIo({ "in/jobs.jsonl": '{"id":"a","priority":2}\n{"id":"b"}\n' });
  assert.equal(run(["enqueue", "q", "in/jobs.jsonl", "70"], io).text, "enqueued a\nenqueued b\n");
  assert.equal(run(["enqueue", "q", "in/jobs.jsonl"], io).text, "skipped a\nskipped b\n");
  assert.equal(open("q", io).get("a").enqueuedAt, 70);
  assert.match(run(["stats", "q"], io).text, /^ready {10}2\n/);
  assert.deepEqual(run(["unknown", "q"], io), { code: 2, text: usage() });
});

test("the stats command reads the v1 store in data", () => {
  const dir = fileURLToPath(new URL("../data/v1-basic", import.meta.url));
  assert.equal(
    statsReport(dir, createDiskIo()),
    [
      "ready          4",
      "leased         0",
      "backoff        0",
      "done           1",
      "dead           1",
      "cancelled      1",
      "total          7",
      ""
    ].join("\n")
  );
});
