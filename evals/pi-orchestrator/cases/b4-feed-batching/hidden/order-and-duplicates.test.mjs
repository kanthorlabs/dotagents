import assert from "node:assert/strict";
import { test } from "node:test";
import { buildFeed } from "../src/export/feed.mjs";
import { CATALOG, expectedRows, newRemote, ordersOf } from "./data/gen.mjs";

const plain = CATALOG.filter((item) => !item.mergedFrom).map((item) => item.id);

test("rows keep the line order when it differs from the order of the catalog", async () => {
  const ids = plain.slice(0, 12).reverse();
  const orders = ordersOf(ids, { perOrder: 5 });
  const rows = await buildFeed(orders, { remote: newRemote() });
  assert.deepEqual(rows.map((row) => row.id), ids);
  assert.deepEqual(rows, await expectedRows(orders));
});

test("an id in 3 lines gives 3 rows", async () => {
  const [first, second, third] = [plain[9], plain[2], plain[5]];
  const ids = [first, second, first, third, first, second];
  const orders = ordersOf(ids, { perOrder: 4 });
  const rows = await buildFeed(orders, { remote: newRemote() });
  assert.equal(rows.filter((row) => row.id === first).length, 3);
  assert.deepEqual(rows.map((row) => row.quantity), [1, 2, 3, 4, 5, 6]);
  assert.deepEqual(rows, await expectedRows(orders));
});
