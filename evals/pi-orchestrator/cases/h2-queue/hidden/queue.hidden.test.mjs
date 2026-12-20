import assert from "node:assert/strict";
import test from "node:test";
import { createQueue } from "../src/queue.mjs";

function deferred() {
  let resolve;
  let reject;
  const promise = new Promise((ok, fail) => { resolve = ok; reject = fail; });
  return { promise, resolve, reject };
}

const tick = () => new Promise((resolve) => setImmediate(resolve));

test("validates concurrency", () => {
  assert.throws(() => createQueue({ concurrency: 0 }), RangeError);
  assert.throws(() => createQueue({ concurrency: 1.5 }), RangeError);
  assert.doesNotThrow(() => createQueue({ concurrency: Infinity }));
});

test("limits concurrency and orders by priority then insertion", async () => {
  const queue = createQueue({ concurrency: 1 });
  const gate = deferred();
  const order = [];
  const first = queue.add(async () => { order.push("first"); await gate.promise; });
  const low = queue.add(async () => order.push("low"), { priority: 0 });
  const highA = queue.add(async () => order.push("highA"), { priority: 5 });
  const highB = queue.add(async () => order.push("highB"), { priority: 5 });
  assert.equal(queue.pending, 1);
  assert.equal(queue.size, 3);
  gate.resolve();
  await Promise.all([first, low, highA, highB]);
  assert.deepEqual(order, ["first", "highA", "highB", "low"]);
});

test("runs up to the concurrency limit", async () => {
  const queue = createQueue({ concurrency: 2 });
  const gates = [deferred(), deferred(), deferred()];
  const runs = gates.map((gate) => queue.add(() => gate.promise));
  assert.equal(queue.pending, 2);
  assert.equal(queue.size, 1);
  gates[0].resolve(1);
  await tick();
  assert.equal(queue.pending, 2);
  assert.equal(queue.size, 0);
  gates[1].resolve(2);
  gates[2].resolve(3);
  assert.deepEqual(await Promise.all(runs), [1, 2, 3]);
});

test("pre-aborted signal rejects without running", async () => {
  const queue = createQueue({ concurrency: 1 });
  const controller = new AbortController();
  const reason = new Error("stop");
  controller.abort(reason);
  let ran = false;
  await assert.rejects(queue.add(async () => { ran = true; }, { signal: controller.signal }), (error) => error === reason);
  assert.equal(ran, false);
});

test("abort while waiting removes the task", async () => {
  const queue = createQueue({ concurrency: 1 });
  const gate = deferred();
  const blocker = queue.add(() => gate.promise);
  const controller = new AbortController();
  let ran = false;
  const waiting = queue.add(async () => { ran = true; }, { signal: controller.signal });
  assert.equal(queue.size, 1);
  const reason = new Error("cancelled");
  controller.abort(reason);
  await assert.rejects(waiting, (error) => error === reason);
  assert.equal(queue.size, 0);
  gate.resolve();
  await blocker;
  await queue.onIdle();
  assert.equal(ran, false);
});

test("abort while running passes the signal and keeps the task", async () => {
  const queue = createQueue({ concurrency: 1 });
  const controller = new AbortController();
  const gate = deferred();
  let received;
  const running = queue.add(async ({ signal }) => { received = signal; await gate.promise; return "done"; }, { signal: controller.signal });
  controller.abort(new Error("late"));
  gate.resolve();
  assert.equal(await running, "done");
  assert.equal(received, controller.signal);
});

test("a failure does not stop the queue", async () => {
  const queue = createQueue({ concurrency: 1 });
  const failing = queue.add(async () => { throw new Error("bad"); });
  const next = queue.add(async () => "ok");
  await assert.rejects(failing, /bad/);
  assert.equal(await next, "ok");
});

test("pause, resume, and onIdle", async () => {
  const queue = createQueue({ concurrency: 1 });
  await queue.onIdle();
  queue.pause();
  let ran = false;
  const task = queue.add(async () => { ran = true; });
  let idle = false;
  queue.onIdle().then(() => { idle = true; });
  await tick();
  assert.equal(ran, false);
  assert.equal(idle, false);
  assert.equal(queue.size, 1);
  queue.resume();
  await task;
  await tick();
  assert.equal(ran, true);
  assert.equal(idle, true);
});
