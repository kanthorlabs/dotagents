import assert from "node:assert/strict";
import test from "node:test";
import { createCache } from "../src/cache/store.mjs";

function fakeClock(start) {
  let now = start;
  return { now: () => now, advance: (ms) => (now += ms) };
}

test("serves an entry until the last fresh millisecond", () => {
  const clock = fakeClock(1_000);
  const cache = createCache({ clock });
  cache.set("profile", "ana@example.com", { name: "Ana" });
  clock.advance(3_600_000 - 1);
  assert.deepEqual(cache.get("profile", "ana@example.com"), { name: "Ana" });
});

test("reads ignore the letter case of the identifier", () => {
  const cache = createCache({ clock: fakeClock(0) });
  cache.set("profile", "ana@example.com", 1);
  assert.equal(cache.get("profile", " ANA@example.com "), 1);
});
