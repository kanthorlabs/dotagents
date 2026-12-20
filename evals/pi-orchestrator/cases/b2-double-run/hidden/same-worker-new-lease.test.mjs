import assert from "node:assert/strict";
import { test } from "node:test";
import { createQueue, createClock, createScheduler } from "./lib/api.mjs";

function twice() {
  const clock = createClock(0);
  const queue = createQueue({ clock, leaseMs: 30_000 });
  const scheduler = createScheduler({ clock, queue });
  queue.enqueue({ id: "j" });
  const old = queue.lease("w-a");
  clock.set(30_000);
  scheduler.tick();
  clock.set(32_000);
  const fresh = queue.lease("w-a");
  return { clock, queue, scheduler, old, fresh };
}

test("each lease of the same worker is a different lease", () => {
  const { old, fresh } = twice();
  assert.equal(fresh.jobId, "j");
  assert.equal(fresh.workerId, old.workerId);
  assert.notEqual(fresh.token, old.token);
});

test("the old lease of the same worker cannot complete the job", () => {
  const { clock, queue, old, fresh } = twice();
  clock.set(33_000);
  assert.equal(queue.ack(old), false);
  assert.equal(queue.get("j").state, "leased");
  assert.equal(queue.ack(fresh), true);
  assert.equal(queue.get("j").state, "done");
});

test("the old lease of the same worker cannot fail or extend the job", () => {
  const { clock, queue, scheduler, old, fresh } = twice();
  clock.set(33_000);
  assert.equal(queue.nack(old, "late"), false);
  assert.equal(queue.heartbeat(old), false);
  assert.equal(queue.get("j").state, "leased");
  assert.equal(queue.get("j").lastError, null);
  clock.set(61_999);
  scheduler.tick();
  assert.equal(queue.get("j").state, "leased");
  clock.set(62_000);
  scheduler.tick();
  assert.equal(queue.get("j").state, "ready");
  assert.equal(queue.ack(fresh), false);
});

test("the new lease of the same worker extends and completes the job", () => {
  const { clock, queue, scheduler, fresh } = twice();
  clock.set(50_000);
  assert.equal(queue.heartbeat(fresh), true);
  clock.set(70_000);
  scheduler.tick();
  assert.equal(queue.ack(fresh), true);
});
