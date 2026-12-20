import assert from "node:assert/strict";
import { test } from "node:test";
import { buildFeed } from "../src/export/feed.mjs";
import { KNOWN_IDS, MERGED, distinctIds, newRemote, ordersOf, unknownId } from "./data/gen.mjs";

async function requestsFor(orders) {
  const remote = newRemote();
  const rows = await buildFeed(orders, { remote });
  assert.equal(rows.length, orders.reduce((sum, order) => sum + order.lines.length, 0));
  return remote.counters.requests;
}

for (const count of [1, 100, 101, 250]) {
  test(`a feed with ${count} distinct ids stays in the request budget`, async () => {
    const orders = ordersOf(KNOWN_IDS.slice(0, count));
    assert.equal(distinctIds(orders), count);
    assert.ok((await requestsFor(orders)) <= Math.ceil(count / 100));
  });
}

test("the budget counts distinct ids and not order lines", async () => {
  const ids = KNOWN_IDS.slice(20, 120);
  const orders = ordersOf([...ids, ...ids, ...ids]);
  assert.equal(distinctIds(orders), 100);
  assert.ok((await requestsFor(orders)) <= 1);
});

test("unknown ids and merged ids stay in the request budget", async () => {
  const ids = [
    ...KNOWN_IDS.slice(0, 120),
    ...MERGED.slice(0, 12).map((item) => item.mergedFrom[0]),
    ...Array.from({ length: 18 }, (_, index) => unknownId(index + 1))
  ];
  const orders = ordersOf(ids);
  assert.equal(distinctIds(orders), 150);
  assert.ok((await requestsFor(orders)) <= 2);
});
