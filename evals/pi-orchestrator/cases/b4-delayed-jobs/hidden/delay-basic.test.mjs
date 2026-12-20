import assert from "node:assert/strict";
import { test } from "node:test";
import { createClock, createQueue, createScheduler } from "./lib/api.mjs";

function setup(start = 1000) {
  const clock = createClock(start);
  const queue = createQueue({ clock });
  const scheduler = createScheduler({ clock, queue });
  return { clock, queue, scheduler };
}

test("a delayed job is invisible before runAt and leased at runAt", () => {
  const { clock, queue, scheduler } = setup();
  assert.equal(queue.enqueue({ id: "later", payload: { kind: "mail" } }, { runAt: 5000 }), "later");
  scheduler.tick();
  assert.equal(queue.lease("w-1"), null);
  clock.set(4999);
  scheduler.tick();
  assert.equal(queue.lease("w-1"), null);
  clock.set(5000);
  scheduler.tick();
  const held = queue.lease("w-1");
  assert.equal(held.jobId, "later");
  assert.equal(queue.get("later").attempts, 1);
  assert.deepEqual(queue.get("later").payload, { kind: "mail" });
  assert.equal(queue.ack(held), true);
  assert.equal(queue.get("later").state, "done");
});

test("an immediate job runs while a delayed job waits", () => {
  const { clock, queue, scheduler } = setup();
  queue.enqueue({ id: "later", priority: 9 }, { runAt: 3000 });
  queue.enqueue({ id: "now" });
  scheduler.tick();
  assert.equal(queue.lease("w-1").jobId, "now");
  assert.equal(queue.lease("w-1"), null);
  clock.set(7000);
  scheduler.tick();
  assert.equal(queue.lease("w-1").jobId, "later");
  assert.equal(queue.lease("w-1"), null);
});

test("a job with a runAt that is not in the future runs like an immediate job", () => {
  const { queue, scheduler } = setup(8000);
  queue.enqueue({ id: "past" }, { runAt: 2000 });
  queue.enqueue({ id: "exact" }, { runAt: 8000 });
  scheduler.tick();
  assert.equal(queue.lease("w-1").jobId, "past");
  assert.equal(queue.lease("w-1").jobId, "exact");
});

test("a delayed job that fails retries with the normal backoff", () => {
  const { clock, queue, scheduler } = setup();
  queue.enqueue({ id: "later" }, { runAt: 2000 });
  clock.set(2000);
  scheduler.tick();
  assert.equal(queue.nack(queue.lease("w-1"), "failure"), true);
  clock.set(2999);
  scheduler.tick();
  assert.equal(queue.lease("w-1"), null);
  clock.set(3000);
  scheduler.tick();
  assert.equal(queue.lease("w-1").jobId, "later");
});
