import assert from "node:assert/strict";
import { test } from "node:test";
import { buildFeed } from "../src/export/feed.mjs";
import { CATALOG, expectedRows, newRemote, ordersOf } from "./data/gen.mjs";

const plain = CATALOG.filter((item) => !item.mergedFrom).map((item) => item.id);

for (const count of [101, 250]) {
  test(`a feed with ${count} distinct ids succeeds`, async () => {
    const orders = ordersOf(plain.slice(0, count));
    const rows = await buildFeed(orders, { remote: newRemote() });
    assert.equal(rows.length, count);
    assert.deepEqual(rows, await expectedRows(orders));
  });
}
