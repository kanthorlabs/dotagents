import assert from "node:assert/strict";
import { test } from "node:test";
import { openDatabase } from "../src/db/memory.mjs";
import { getLevel, setLevel } from "../src/stock/api.mjs";
import { pullCounts } from "../src/sync/pull.mjs";
import { pushLevels } from "../src/sync/push.mjs";

test("pullCounts applies the counts after its cursor", async () => {
  const db = openDatabase();
  const counts = [
    { seq: 1, sku: "KB-1001", warehouse: "WH-A", quantity: 4 },
    { seq: 2, sku: "KB-1001", warehouse: "WH-B", quantity: 6 },
    { seq: 3, sku: "MS-2002", warehouse: "WH-A", quantity: 1 }
  ];
  const source = { countsSince: async (since) => counts.filter((count) => count.seq > since && count.seq <= since + 2) };
  assert.deepEqual(await pullCounts(db, source), { applied: 2, cursor: 2 });
  assert.deepEqual(await pullCounts(db, source), { applied: 1, cursor: 3 });
  assert.deepEqual(await pullCounts(db, source), { applied: 0, cursor: 3 });
  assert.equal(getLevel(db, "KB-1001").total, 10);
  assert.equal(getLevel(db, "MS-2002").total, 1);
});

test("pushLevels sends the levels in batches", async () => {
  const db = openDatabase({ push: { batchSize: 2 } });
  setLevel(db, "KB-1001", "WH-A", 4);
  setLevel(db, "MS-2002", "WH-A", 1);
  const sent = [];
  const sink = { send: async (batch) => sent.push(batch.map((level) => `${level.sku}=${level.total}`)) };
  assert.deepEqual(await pushLevels(db, sink, ["KB-1001", "MS-2002", "CB-3003"]), { sent: 3, batches: 2 });
  assert.deepEqual(sent, [["KB-1001=4", "MS-2002=1"], ["CB-3003=0"]]);
});

test("pushLevels sends nothing for an empty list", async () => {
  const db = openDatabase();
  const sink = { send: async () => assert.fail("no batch expected") };
  assert.deepEqual(await pushLevels(db, sink, []), { sent: 0, batches: 0 });
});
