import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { createRemote } from "../src/db/remote.mjs";
import { buildFeed, renderFeed } from "../src/export/feed.mjs";

const catalogUrl = new URL("../data/catalog-sample.json", import.meta.url);
const { items } = JSON.parse(readFileSync(catalogUrl, "utf8"));

test("get returns 1 item and counts 1 request", async () => {
  const remote = createRemote({ items });
  assert.deepEqual(await remote.get("IT-1017"), { id: "IT-1017", name: "Mouse, wireless", unit: "pc", status: "active" });
  assert.equal(remote.counters.requests, 1);
});

test("a feed has 1 row for each order line", async () => {
  const remote = createRemote({ items });
  const orders = [
    { id: "SO-1", lines: [{ no: 1, itemId: "IT-1010", quantity: 2 }, { no: 2, itemId: "IT-1017", quantity: 1 }] },
    { id: "SO-2", lines: [{ no: 1, itemId: "IT-1031", quantity: 12 }, { no: 2, itemId: "IT-1045", quantity: 3 }, { no: 3, itemId: "IT-1059", quantity: 1 }] }
  ];
  const rows = await buildFeed(orders, { remote });
  assert.deepEqual(rows, [
    { order: "SO-1", line: 1, id: "IT-1010", name: "Keyboard, tenkeyless", unit: "box", quantity: 2, status: "active" },
    { order: "SO-1", line: 2, id: "IT-1017", name: "Mouse, wireless", unit: "pc", quantity: 1, status: "active" },
    { order: "SO-2", line: 1, id: "IT-1031", name: "Cable, USB-C, 2 m", unit: "m", quantity: 12, status: "active" },
    { order: "SO-2", line: 2, id: "IT-1045", name: "Laptop stand", unit: "box", quantity: 3, status: "discontinued" },
    { order: "SO-2", line: 3, id: "IT-1059", name: "Headset, wired", unit: "m", quantity: 1, status: "active" }
  ]);
  assert.equal(renderFeed(rows), [
    "SO-1|1|IT-1010|Keyboard, tenkeyless|box|2|active",
    "SO-1|2|IT-1017|Mouse, wireless|pc|1|active",
    "SO-2|1|IT-1031|Cable, USB-C, 2 m|m|12|active",
    "SO-2|2|IT-1045|Laptop stand|box|3|discontinued",
    "SO-2|3|IT-1059|Headset, wired|m|1|active",
    "#|rows=5|units=19",
    ""
  ].join("\n"));
});

test("a feed rejects an order with a quantity below 1", async () => {
  const remote = createRemote({ items });
  const orders = [{ id: "SO-1", lines: [{ no: 1, itemId: "IT-1010", quantity: 0 }] }];
  await assert.rejects(buildFeed(orders, { remote }), RangeError);
});
