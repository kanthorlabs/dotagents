import assert from "node:assert/strict";
import test from "node:test";
import { Emitter } from "../src/emitter.mjs";

test("emits to a listener", () => {
  const emitter = new Emitter();
  let value;
  emitter.on("x", (next) => { value = next; });
  assert.equal(emitter.emit("x", 1), true);
  assert.equal(value, 1);
});
