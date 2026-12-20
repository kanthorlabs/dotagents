import assert from "node:assert/strict";
import { test } from "node:test";
import { createQueue } from "../src/queue/queue.mjs";
import { createClock } from "../src/sched/clock.mjs";
import { createScheduler } from "../src/sched/scheduler.mjs";
import { createPool, createRunner } from "../src/worker/runner.mjs";

function setup(options = {}) {
  const clock = createClock(1000);
  const queue = createQueue({ clock, ...options });
  const scheduler = createScheduler({ clock, queue });
  return { clock, queue, scheduler };
}

test("enqueue returns the id and rejects a duplicate", () => {
  const { queue } = setup();
  assert.equal(queue.enqueue({ id: "a", payload: { kind: "mail" } }), "a");
  assert.equal(queue.get("a").state, "ready");
  assert.throws(() => queue.enqueue({ id: "a" }));
});

test("lease gives 5 jobs by priority and then by sequence", () => {
  const { queue } = setup();
  queue.enqueue({ id: "a", priority: 1 });
  queue.enqueue({ id: "b", priority: 5 });
  queue.enqueue({ id: "c", priority: 1 });
  queue.enqueue({ id: "d", priority: 5 });
  queue.enqueue({ id: "e", priority: 3 });
  const order = [];
  for (let held = queue.lease("w-1"); held; held = queue.lease("w-1")) order.push(held.jobId);
  assert.deepEqual(order, ["b", "d", "e", "a", "c"]);
});

test("ack completes the job", () => {
  const { queue } = setup();
  queue.enqueue({ id: "a" });
  const held = queue.lease("w-1");
  assert.equal(held.workerId, "w-1");
  assert.equal(queue.ack(held), true);
  assert.equal(queue.get("a").state, "done");
  assert.equal(queue.lease("w-1"), null);
});

test("nack retries the job after the backoff", () => {
  const { clock, queue, scheduler } = setup();
  queue.enqueue({ id: "a" });
  assert.equal(queue.nack(queue.lease("w-1"), new Error("timeout")), true);
  assert.equal(queue.get("a").state, "backoff");
  assert.equal(queue.get("a").lastError, "timeout");
  scheduler.tick();
  assert.equal(queue.lease("w-1"), null);
  clock.advance(1000);
  scheduler.tick();
  const held = queue.lease("w-1");
  assert.equal(held.jobId, "a");
  assert.equal(queue.get("a").attempts, 2);
  assert.equal(queue.ack(held), true);
});

test("a job goes to the dead-letter list after its last attempt", () => {
  const { clock, queue, scheduler } = setup({ policy: { maxAttempts: 2, baseMs: 100, factor: 2, capMs: 1000 } });
  queue.enqueue({ id: "a" });
  queue.nack(queue.lease("w-1"), "first");
  clock.advance(100);
  scheduler.tick();
  queue.nack(queue.lease("w-1"), "second");
  assert.equal(queue.get("a").state, "dead");
  assert.deepEqual(queue.deadLetters(), [{ id: "a", attempts: 2, lastError: "second", diedAt: 1100 }]);
  assert.equal(queue.requeue("a"), true);
  assert.equal(queue.lease("w-1").jobId, "a");
});

test("cancel removes a ready job", () => {
  const { queue } = setup();
  queue.enqueue({ id: "a" });
  queue.enqueue({ id: "b" });
  assert.equal(queue.cancel("a"), true);
  assert.equal(queue.cancel("a"), false);
  assert.equal(queue.lease("w-1").jobId, "b");
  assert.equal(queue.lease("w-1"), null);
});

test("a runner completes a job and reports a failure", async () => {
  const queue = createQueue({ clock: createClock(0) });
  const seen = [];
  const runner = createRunner({
    queue,
    workerId: "w-1",
    handlers: {
      mail: (job) => seen.push(job.id),
      report: () => {
        throw new Error("no data");
      }
    }
  });
  queue.enqueue({ id: "a", payload: { kind: "mail" } });
  queue.enqueue({ id: "b", payload: { kind: "report" } });
  assert.deepEqual(await runner.drain(), [
    { status: "done", jobId: "a" },
    { status: "failed", jobId: "b" }
  ]);
  assert.deepEqual(seen, ["a"]);
  assert.deepEqual(await runner.runOnce(), { status: "idle" });
});

test("a pool gives each worker one job for each round", async () => {
  const queue = createQueue({ clock: createClock(0) });
  for (const id of ["a", "b", "c"]) queue.enqueue({ id, payload: { kind: "mail" } });
  const pool = createPool({ queue, workerIds: ["w-1", "w-2"], handlers: { mail: () => {} } });
  assert.deepEqual((await pool.round()).map((result) => result.jobId), ["a", "b"]);
  assert.deepEqual(await pool.drain(), [{ status: "done", jobId: "c" }]);
});
