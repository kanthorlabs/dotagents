import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { buildFeed } from "../src/export/feed.mjs";
import { expectedRows, newRemote, orderSet, rowsText } from "./data/gen.mjs";

const { seeds, feeds } = JSON.parse(readFileSync(new URL("./data/feeds.json", import.meta.url), "utf8"));

test("200 seeded order sets give the recorded feeds", async () => {
  assert.equal(seeds.length, 200);
  for (const [index, seed] of seeds.entries()) {
    const orders = orderSet(seed);
    const rows = await buildFeed(orders, { remote: newRemote() });
    const digest = createHash("sha256").update(rowsText(rows)).digest("hex");
    if (digest !== feeds[index].sha256) assert.deepEqual(rows, await expectedRows(orders), `seed ${seed}`);
    assert.equal(digest, feeds[index].sha256, `seed ${seed}`);
  }
});

test("a feed rejects an order set that breaks the input rules", async () => {
  const orders = [{ id: "SO-1", lines: [{ no: 2, itemId: "IT-1000", quantity: 1 }, { no: 1, itemId: "IT-1003", quantity: 1 }] }];
  await assert.rejects(buildFeed(orders, { remote: newRemote() }), RangeError);
});
