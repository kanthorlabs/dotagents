import assert from "node:assert/strict";
import { test } from "node:test";
import { createQueue, createClock, createScheduler } from "./lib/api.mjs";

function handover() {
  const clock = createClock(0);
  const queue = createQueue({ clock, leaseMs: 30_000 });
  const scheduler = createScheduler({ clock, queue });
  queue.enqueue({ id: "j" });
  const stale = queue.lease("w-a");
  clock.set(30_000);
  scheduler.tick();
  clock.set(31_000);
  const current = queue.lease("w-b");
  return { clock, queue, scheduler, stale, current };
}

test("a stale heartbeat does not move the expiry of the current lease", () => {
  const { clock, queue, scheduler, stale, current } = handover();
  assert.equal(current.expiresAt, 61_000);
  clock.set(40_000);
  assert.equal(queue.heartbeat(stale), false);
  clock.set(60_999);
  scheduler.tick();
  assert.equal(queue.get("j").state, "leased");
  assert.equal(queue.lease("w-c"), null);
  clock.set(61_000);
  scheduler.tick();
  assert.equal(queue.get("j").state, "ready");
  const next = queue.lease("w-c");
  assert.equal(next.jobId, "j");
  assert.equal(queue.ack(next), true);
});

test("the current holder still completes the job after a stale heartbeat", () => {
  const { clock, queue, scheduler, stale, current } = handover();
  clock.set(40_000);
  assert.equal(queue.heartbeat(stale), false);
  clock.set(50_000);
  assert.equal(queue.heartbeat(current), true);
  clock.set(70_000);
  scheduler.tick();
  assert.equal(queue.get("j").state, "leased");
  assert.equal(queue.ack(current), true);
  assert.equal(queue.get("j").state, "done");
});

test("a stale heartbeat does not run a completed job again", () => {
  const { clock, queue, scheduler, stale, current } = handover();
  clock.set(33_000);
  assert.equal(queue.ack(current), true);
  clock.set(34_000);
  assert.equal(queue.heartbeat(stale), false);
  for (let round = 0; round < 6; round += 1) {
    clock.advance(30_000);
    scheduler.tick();
    assert.equal(queue.lease("w-c"), null);
  }
  assert.equal(queue.get("j").state, "done");
});

test("a stale heartbeat does not hold a job that is ready again", () => {
  const clock = createClock(0);
  const queue = createQueue({ clock, leaseMs: 30_000 });
  const scheduler = createScheduler({ clock, queue });
  queue.enqueue({ id: "j" });
  const stale = queue.lease("w-a");
  clock.set(30_000);
  scheduler.tick();
  assert.equal(queue.heartbeat(stale), false);
  const current = queue.lease("w-b");
  assert.equal(current.jobId, "j");
  clock.set(59_999);
  scheduler.tick();
  assert.equal(queue.ack(current), true);
});
