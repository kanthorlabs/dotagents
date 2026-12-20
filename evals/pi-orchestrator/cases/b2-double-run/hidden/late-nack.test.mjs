import assert from "node:assert/strict";
import { test } from "node:test";
import { createQueue, createClock, createScheduler, stats } from "./lib/api.mjs";

function expired() {
  const clock = createClock(0);
  const queue = createQueue({ clock, leaseMs: 30_000 });
  const scheduler = createScheduler({ clock, queue });
  queue.enqueue({ id: "j" });
  const stale = queue.lease("w-a");
  clock.set(30_000);
  scheduler.tick();
  return { clock, queue, scheduler, stale };
}

function drain(clock, queue, scheduler, worker) {
  const leased = [];
  for (let round = 0; round < 8; round += 1) {
    clock.advance(61_000);
    scheduler.tick();
    for (let held = queue.lease(worker); held; held = queue.lease(worker)) leased.push(held);
  }
  return leased;
}

test("a stale nack does not take the job from the current holder", () => {
  const { clock, queue, scheduler, stale } = expired();
  clock.set(31_000);
  const current = queue.lease("w-b");
  const before = queue.get("j");
  clock.set(35_000);
  assert.equal(queue.nack(stale, new Error("late failure")), false);
  assert.deepEqual(queue.get("j"), before);
  assert.deepEqual(stats(queue), { ...stats(queue), leased: 1, backoff: 0, ready: 0 });
  clock.set(40_000);
  scheduler.tick();
  assert.equal(queue.lease("w-c"), null);
  assert.equal(queue.ack(current), true);
  assert.deepEqual(drain(clock, queue, scheduler, "w-c"), []);
  assert.equal(queue.get("j").state, "done");
  assert.equal(queue.get("j").attempts, 2);
});

test("a stale nack does not change a job that is ready again", () => {
  const { clock, queue, scheduler, stale } = expired();
  const before = queue.get("j");
  clock.set(30_500);
  assert.equal(queue.nack(stale, "late failure"), false);
  assert.deepEqual(queue.get("j"), before);
  const current = queue.lease("w-b");
  assert.equal(current.jobId, "j");
  assert.equal(queue.lease("w-c"), null);
  assert.equal(queue.ack(current), true);
  assert.deepEqual(drain(clock, queue, scheduler, "w-c"), []);
});

test("a stale nack does not run a completed job again", () => {
  const { clock, queue, scheduler, stale } = expired();
  clock.set(31_000);
  assert.equal(queue.ack(queue.lease("w-b")), true);
  clock.set(32_000);
  assert.equal(queue.nack(stale, "late failure"), false);
  assert.equal(queue.get("j").state, "done");
  assert.equal(queue.get("j").lastError, null);
  assert.deepEqual(drain(clock, queue, scheduler, "w-c"), []);
  assert.equal(stats(queue).done, 1);
});
