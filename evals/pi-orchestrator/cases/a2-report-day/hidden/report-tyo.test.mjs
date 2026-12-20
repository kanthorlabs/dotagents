import assert from "node:assert/strict";
import test from "node:test";
import { dailyReport, rangeReport } from "../src/report/daily.mjs";
import { createLedger } from "../src/sales/ledger.mjs";
import { loadStores } from "../src/stores/load.mjs";

function tokyoLedger() {
  return createLedger([
    { id: "t-prev", store: "TYO-1", at: "2026-03-09T14:00:00Z", amountCents: 1000, items: [{ sku: "FAN", quantity: 1 }] },
    { id: "t-morning", store: "TYO-1", at: "2026-03-09T23:30:00Z", amountCents: 2500, items: [{ sku: "CUP", quantity: 2 }] },
    { id: "t-evening", store: "TYO-1", at: "2026-03-10T14:50:00Z", amountCents: 4000, items: [{ sku: "CUP", quantity: 1 }] },
    { id: "t-next", store: "TYO-1", at: "2026-03-10T15:10:00Z", amountCents: 700, items: [] },
    { id: "l-other", store: "LON-1", at: "2026-03-10T10:00:00Z", amountCents: 999, items: [] },
  ]);
}

test("Tokyo early morning sales belong to their own day", () => {
  const report = dailyReport({ ledger: tokyoLedger(), stores: loadStores(), storeCode: "TYO-1", day: "2026-03-10" });
  assert.deepEqual(report.saleIds, ["t-morning", "t-evening"]);
  assert.equal(report.totalCents, 6500);
  assert.equal(report.firstSale, "08:30");
  assert.equal(report.lastSale, "23:50");
  assert.deepEqual(report.topItems, [{ sku: "CUP", quantity: 3 }]);
});

test("Tokyo neighbour days", () => {
  const ledger = tokyoLedger();
  const stores = loadStores();
  assert.deepEqual(dailyReport({ ledger, stores, storeCode: "TYO-1", day: "2026-03-09" }).saleIds, ["t-prev"]);
  assert.deepEqual(dailyReport({ ledger, stores, storeCode: "TYO-1", day: "2026-03-11" }).saleIds, ["t-next"]);
});

test("Tokyo range report", () => {
  const range = rangeReport({ ledger: tokyoLedger(), stores: loadStores(), storeCode: "TYO-1", from: "2026-03-09", to: "2026-03-11" });
  assert.deepEqual(range.days.map((day) => day.salesCount), [1, 2, 1]);
  assert.equal(range.totalCents, 8200);
});

test("documented instant belongs to the next Tokyo day", () => {
  const ledger = createLedger([{ id: "doc", store: "TYO-1", at: "2026-03-10T23:30:00Z", amountCents: 100 }]);
  const report = dailyReport({ ledger, stores: loadStores(), storeCode: "TYO-1", day: "2026-03-11" });
  assert.deepEqual(report.saleIds, ["doc"]);
});
