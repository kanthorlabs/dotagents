import assert from "node:assert/strict";
import { test } from "node:test";
import { createRemote } from "../src/db/remote.mjs";
import { CATALOG, MERGED, OLD_IDS, KNOWN_IDS, newRemote, unknownId } from "./data/gen.mjs";

test("get returns the same items and counts the same requests as before", async () => {
  const remote = createRemote({ items: structuredClone(CATALOG) });
  const pinned = newRemote();
  const ids = [...KNOWN_IDS.slice(0, 30), ...OLD_IDS.slice(0, 10), unknownId(1), unknownId(2)];
  for (const [index, id] of ids.entries()) {
    assert.deepEqual(await remote.get(id), await pinned.get(id));
    assert.equal(remote.counters.requests, index + 1);
  }
});

test("get follows a merge and returns null for an unknown id", async () => {
  const remote = createRemote({ items: structuredClone(CATALOG) });
  const merged = MERGED[0];
  const item = await remote.get(merged.mergedFrom[0]);
  assert.deepEqual(item, { id: merged.id, name: merged.name, unit: merged.unit, status: merged.status, mergedFrom: merged.mergedFrom });
  assert.equal(await remote.get(unknownId(5)), null);
  assert.equal(remote.counters.requests, 2);
});
