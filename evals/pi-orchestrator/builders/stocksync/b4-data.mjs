import { copyFileSync, writeFileSync } from "node:fs";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
const caseDir = process.argv[2];
copyFileSync(`${caseDir}/fixture/src/db/remote.mjs`, `${caseDir}/hidden/data/remote.mjs`);
const gen = await import(`${caseDir}/hidden/data/gen.mjs`);
const { buildFeed } = await import(`${caseDir}/fixture/src/export/feed.mjs`);
const seeds = Array.from({ length: 200 }, (_, index) => 5200 + index * 17);
const feeds = [];
const stats = { lines: 0, unknown: 0, merged: 0, big: 0, empty: 0 };
for (const seed of seeds) {
  const orders = gen.orderSet(seed);
  const rows = await buildFeed(orders, { remote: gen.newRemote() });
  assert.deepEqual(rows, await gen.expectedRows(orders));
  feeds.push({ rows: rows.length, sha256: createHash("sha256").update(gen.rowsText(rows)).digest("hex") });
  stats.lines += rows.length;
  stats.unknown += rows.filter((row) => row.status === "unknown").length;
  stats.merged += rows.filter((row) => gen.OLD_IDS.includes(row.id)).length;
  if (gen.distinctIds(orders) > 100) stats.big += 1;
  if (rows.length === 0) stats.empty += 1;
}
writeFileSync(`${caseDir}/hidden/data/feeds.json`, `${JSON.stringify({ seeds, feeds })}\n`);
console.log(stats, gen.MERGED.length, gen.OLD_IDS.length);
