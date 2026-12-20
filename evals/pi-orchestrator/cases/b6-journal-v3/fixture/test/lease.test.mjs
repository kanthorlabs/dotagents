import assert from "node:assert/strict";
import { test } from "node:test";
import { createQueue } from "../src/queue/queue.mjs";
import { createClock } from "../src/sched/clock.mjs";
import { createScheduler } from "../src/sched/scheduler.mjs";
import { createHeartbeat } from "../src/worker/heartbeat.mjs";

function setup() {
  const clock = createClock(0);
  const queue = createQueue({ clock, leaseMs: 1000 });
  const scheduler = createScheduler({ clock, queue });
  queue.enqueue({ id: "a" });
  return { clock, queue, scheduler };
}

test("a heartbeat extends the lease", () => {
  const { clock, queue, scheduler } = setup();
  const held = queue.lease("w-1");
  assert.equal(held.expiresAt, 1000);
  clock.advance(800);
  assert.equal(queue.heartbeat(held), true);
  clock.advance(800);
  scheduler.tick();
  assert.equal(queue.get("a").state, "leased");
  assert.equal(queue.ack(held), true);
});

test("the heartbeat helper extends each tracked lease", () => {
  const { clock, queue, scheduler } = setup();
  const heartbeat = createHeartbeat({ queue, clock, leaseMs: 1000 });
  const held = queue.lease("w-1");
  heartbeat.track(held);
  clock.advance(600);
  assert.deepEqual(heartbeat.pulse(), []);
  clock.advance(600);
  scheduler.tick();
  assert.equal(queue.get("a").state, "leased");
  heartbeat.forget(held);
  assert.deepEqual(heartbeat.tracked(), []);
});

test("an expired lease returns the job to the ready list", () => {
  const { clock, queue, scheduler } = setup();
  const first = queue.lease("w-1");
  clock.advance(1000);
  scheduler.tick();
  assert.equal(queue.get("a").state, "ready");
  const second = queue.lease("w-2");
  assert.equal(queue.ack(first), false);
  assert.equal(queue.get("a").state, "leased");
  assert.equal(queue.ack(second), true);
});
