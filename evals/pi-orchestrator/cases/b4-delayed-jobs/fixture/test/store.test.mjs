import assert from "node:assert/strict";
import { test } from "node:test";
import { createQueue } from "../src/queue/queue.mjs";
import { createClock } from "../src/sched/clock.mjs";
import { open } from "../src/store/index.mjs";
import { createMemoryIo } from "../src/store/io.mjs";

function job(id, seq, extra = {}) {
  return { id, payload: null, priority: 0, seq, state: "ready", attempts: 0, enqueuedAt: 10, retryAt: null, lastError: null, diedAt: null, ...extra };
}

function v2Files() {
  return {
    "q/snapshot.json": `${JSON.stringify({ format: 2, jobs: [job("a", 1), job("b", 2)] })}\n`,
    "q/journal.jsonl": `{"format":2}\n${JSON.stringify({ op: "put", job: job("c", 3) })}\n`
  };
}

test("a v2 store opens and takes a new job", () => {
  const io = createMemoryIo(v2Files());
  const store = open("q", io);
  assert.deepEqual(store.list().map((entry) => entry.id), ["a", "b", "c"]);
  store.put(job("d", 4, { priority: 2 }));
  const again = open("q", io);
  assert.deepEqual(again.list().map((entry) => entry.id), ["a", "b", "c", "d"]);
  assert.equal(again.get("d").priority, 2);
});

test("a compaction keeps the jobs", () => {
  const io = createMemoryIo(v2Files());
  const store = open("q", io);
  store.put(job("d", 4));
  store.compact();
  assert.equal(io.readdir("q").some((name) => name.endsWith(".tmp")), false);
  assert.deepEqual(open("q", io).list(), store.list());
});

test("a restart restores the ready jobs in order", () => {
  const io = createMemoryIo();
  const clock = createClock(50);
  const first = createQueue({ clock, store: open("q", io) });
  first.enqueue({ id: "a", priority: 1 });
  first.enqueue({ id: "b", priority: 4 });
  first.enqueue({ id: "c", priority: 1 });
  const second = createQueue({ clock, store: open("q", io) });
  assert.equal(second.get("b").priority, 4);
  assert.equal(second.get("b").enqueuedAt, 50);
  assert.deepEqual([second.lease("w-1").jobId, second.lease("w-1").jobId, second.lease("w-1").jobId], ["b", "a", "c"]);
});
