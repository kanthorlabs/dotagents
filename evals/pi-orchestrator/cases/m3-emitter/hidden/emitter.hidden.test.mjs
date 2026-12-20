import assert from "node:assert/strict";
import test from "node:test";
import { Emitter } from "../src/emitter.mjs";

test("self removal does not skip the next listener", () => {
  const emitter = new Emitter();
  const calls = [];
  const off = emitter.on("x", () => { calls.push("a"); off(); });
  emitter.on("x", () => calls.push("b"));
  emitter.emit("x");
  assert.deepEqual(calls, ["a", "b"]);
});
test("once runs once even with re-entrant emit", () => {
  const emitter = new Emitter();
  let count = 0;
  emitter.once("x", () => { count += 1; emitter.emit("x"); });
  emitter.emit("x");
  emitter.emit("x");
  assert.equal(count, 1);
  assert.equal(emitter.listenerCount("x"), 0);
});
test("added during emit does not run", () => {
  const emitter = new Emitter();
  const calls = [];
  emitter.on("x", () => { calls.push("a"); emitter.on("x", () => calls.push("late")); });
  emitter.emit("x");
  assert.deepEqual(calls, ["a"]);
});
test("removed during emit does not run", () => {
  const emitter = new Emitter();
  const calls = [];
  const second = () => calls.push("b");
  emitter.on("x", () => { calls.push("a"); emitter.off("x", second); });
  emitter.on("x", second);
  emitter.emit("x");
  assert.deepEqual(calls, ["a"]);
});
test("off removes every registration", () => {
  const emitter = new Emitter();
  const listener = () => {};
  emitter.on("x", listener);
  emitter.on("x", listener);
  emitter.off("x", listener);
  assert.equal(emitter.listenerCount("x"), 0);
  assert.equal(emitter.emit("x"), false);
});
test("one error is rethrown after all listeners", () => {
  const emitter = new Emitter();
  const calls = [];
  const failure = new Error("boom");
  emitter.on("x", () => { throw failure; });
  emitter.on("x", () => calls.push("b"));
  assert.throws(() => emitter.emit("x"), (error) => error === failure);
  assert.deepEqual(calls, ["b"]);
});
test("several errors become an AggregateError", () => {
  const emitter = new Emitter();
  emitter.on("x", () => { throw new Error("one"); });
  emitter.on("x", () => { throw new Error("two"); });
  assert.throws(() => emitter.emit("x"), (error) => error instanceof AggregateError && error.errors.length === 2);
});
test("unsubscribe removes only its registration", () => {
  const emitter = new Emitter();
  const listener = () => {};
  const off = emitter.on("x", listener);
  emitter.on("x", listener);
  off();
  assert.equal(emitter.listenerCount("x"), 1);
});
