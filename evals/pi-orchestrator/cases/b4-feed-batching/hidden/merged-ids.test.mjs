import assert from "node:assert/strict";
import { test } from "node:test";
import { buildFeed } from "../src/export/feed.mjs";
import { CATALOG, MERGED, expectedRows, newRemote, ordersOf } from "./data/gen.mjs";

const plain = CATALOG.filter((item) => !item.mergedFrom).map((item) => item.id);
const double = MERGED.find((item) => item.mergedFrom.length === 2);
const single = MERGED.find((item) => item.mergedFrom.length === 1);

test("a line with an old id gets the data of the item that replaced it and keeps the old id", async () => {
  const ids = [plain[4], single.mergedFrom[0], plain[1]];
  const orders = ordersOf(ids);
  const rows = await buildFeed(orders, { remote: newRemote() });
  assert.deepEqual(rows[1], { order: "SO-7000", line: 2, id: single.mergedFrom[0], name: single.name, unit: single.unit, quantity: 2, status: single.status });
  assert.deepEqual(rows, await expectedRows(orders));
});

test("an old id and the id that replaced it give 1 row each", async () => {
  const ids = [double.mergedFrom[1], plain[3], double.id, double.mergedFrom[0], single.id, single.mergedFrom[0]];
  const orders = ordersOf(ids, { perOrder: 3 });
  const rows = await buildFeed(orders, { remote: newRemote() });
  assert.deepEqual(rows.map((row) => row.id), ids);
  assert.deepEqual(rows.map((row) => row.name), [double.name, CATALOG.find((item) => item.id === plain[3]).name, double.name, double.name, single.name, single.name]);
  assert.deepEqual(rows, await expectedRows(orders));
});
