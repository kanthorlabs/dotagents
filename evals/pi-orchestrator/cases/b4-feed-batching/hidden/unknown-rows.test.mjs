import assert from "node:assert/strict";
import { test } from "node:test";
import { buildFeed } from "../src/export/feed.mjs";
import { CATALOG, expectedRows, newRemote, ordersOf, unknownId } from "./data/gen.mjs";

const plain = CATALOG.filter((item) => !item.mergedFrom).map((item) => item.id);

test("an unknown id gives a row with the status unknown at its line position", async () => {
  const ids = [unknownId(1), plain[0], plain[1], unknownId(2), plain[2], unknownId(3)];
  const orders = ordersOf(ids, { perOrder: 4 });
  const rows = await buildFeed(orders, { remote: newRemote() });
  assert.deepEqual(rows.map((row) => row.status === "unknown"), [true, false, false, true, false, true]);
  assert.deepEqual(rows[3], { order: "SO-7000", line: 4, id: unknownId(2), name: "", unit: "", quantity: 4, status: "unknown" });
  assert.deepEqual(rows, await expectedRows(orders));
});

test("a feed with unknown ids only has 1 row for each line", async () => {
  const orders = ordersOf([unknownId(7), unknownId(8), unknownId(7)]);
  const rows = await buildFeed(orders, { remote: newRemote() });
  assert.deepEqual(rows, await expectedRows(orders));
});
