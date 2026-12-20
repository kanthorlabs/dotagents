import assert from "node:assert/strict";
import test from "node:test";
import { dailyReport } from "../src/report/daily.mjs";
import { purgeExpired } from "../src/retention/purge.mjs";
import { createLedger } from "../src/sales/ledger.mjs";
import { loadStores } from "../src/stores/load.mjs";

test("reports the sales of a London day", () => {
  const ledger = createLedger([
    { id: "s1", store: "LON-1", at: "2026-03-10T09:15:00Z", amountCents: 1200, items: [{ sku: "TEA", quantity: 2 }] },
    { id: "s2", store: "LON-1", at: "2026-03-10T17:40:00Z", amountCents: 800, items: [{ sku: "MUG", quantity: 1 }] },
    { id: "s3", store: "LON-1", at: "2026-03-11T08:00:00Z", amountCents: 500, items: [] },
  ]);
  const report = dailyReport({ ledger, stores: loadStores(), storeCode: "LON-1", day: "2026-03-10" });
  assert.equal(report.salesCount, 2);
  assert.equal(report.totalCents, 2000);
  assert.equal(report.firstSale, "09:15");
  assert.deepEqual(report.topItems[0], { sku: "TEA", quantity: 2 });
});

test("removes London sales older than the retention", () => {
  const ledger = createLedger([
    { id: "old", store: "LON-1", at: "2026-01-01T12:00:00Z", amountCents: 100 },
    { id: "new", store: "LON-1", at: "2026-03-20T12:00:00Z", amountCents: 100 },
  ]);
  const result = purgeExpired({ ledger, stores: loadStores(), now: Date.parse("2026-04-01T12:00:00Z"), retentionDays: 30 });
  assert.deepEqual(result.removed, ["old"]);
  assert.equal(result.remaining, 1);
});
