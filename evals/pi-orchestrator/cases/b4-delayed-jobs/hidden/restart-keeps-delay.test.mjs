import assert from "node:assert/strict";
import { test } from "node:test";
import { createClock, createMemoryIo, createQueue, createScheduler, open } from "./lib/api.mjs";

function start(io, clock) {
  const store = open("q", io);
  const queue = createQueue({ clock, store });
  return { store, queue, scheduler: createScheduler({ clock, queue }) };
}

function leaseAt(clock, scheduler, queue, time) {
  clock.set(time);
  scheduler.tick();
  const held = queue.lease("w-1");
  if (held) queue.ack(held);
  return held ? held.jobId : null;
}

function fill(queue) {
  queue.enqueue({ id: "now" });
  queue.enqueue({ id: "late", priority: 5 }, { runAt: 9000 });
  queue.enqueue({ id: "soon" }, { runAt: 5000 });
}

test("a delayed job stays invisible until runAt after a restart", () => {
  const io = createMemoryIo();
  const clock = createClock(1000);
  fill(start(io, clock).queue);
  clock.set(3000);
  const { queue, scheduler } = start(io, clock);
  assert.equal(leaseAt(clock, scheduler, queue, 3000), "now");
  assert.equal(leaseAt(clock, scheduler, queue, 3000), null);
  assert.equal(leaseAt(clock, scheduler, queue, 4999), null);
  assert.equal(leaseAt(clock, scheduler, queue, 5000), "soon");
  assert.equal(leaseAt(clock, scheduler, queue, 8999), null);
  assert.equal(leaseAt(clock, scheduler, queue, 9000), "late");
  assert.equal(leaseAt(clock, scheduler, queue, 60_000), null);
});

test("a delayed job stays invisible until runAt after a compaction and a restart", () => {
  const io = createMemoryIo();
  const clock = createClock(1000);
  const first = start(io, clock);
  fill(first.queue);
  first.store.compact();
  clock.set(2000);
  const { queue, scheduler } = start(io, clock);
  assert.equal(leaseAt(clock, scheduler, queue, 2000), "now");
  assert.equal(leaseAt(clock, scheduler, queue, 4999), null);
  assert.equal(leaseAt(clock, scheduler, queue, 5000), "soon");
  assert.equal(leaseAt(clock, scheduler, queue, 8999), null);
  assert.equal(leaseAt(clock, scheduler, queue, 9000), "late");
});

test("a job that became due during the restart runs in the normal order", () => {
  const io = createMemoryIo();
  const clock = createClock(1000);
  const first = start(io, clock);
  first.queue.enqueue({ id: "late", priority: 1 }, { runAt: 4000 });
  first.queue.enqueue({ id: "now-1", priority: 1 });
  first.queue.enqueue({ id: "now-2", priority: 3 });
  clock.set(6000);
  const { queue, scheduler } = start(io, clock);
  assert.equal(leaseAt(clock, scheduler, queue, 6000), "now-2");
  assert.equal(leaseAt(clock, scheduler, queue, 6000), "late");
  assert.equal(leaseAt(clock, scheduler, queue, 6000), "now-1");
});

test("a restart loads each delayed job as the queue saved it", () => {
  const io = createMemoryIo();
  const clock = createClock(1000);
  const first = start(io, clock);
  fill(first.queue);
  const known = (jobs) => jobs.map((job) => Object.fromEntries(Object.entries(job).filter(([, value]) => value !== null && value !== undefined)));
  const saved = known(first.queue.list());
  const { queue } = start(io, clock);
  assert.deepEqual(known(queue.list()), saved);
});
