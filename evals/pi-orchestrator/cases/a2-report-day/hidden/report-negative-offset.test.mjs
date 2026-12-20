import assert from "node:assert/strict";
import test from "node:test";
import { dailyReport, rangeReport } from "../src/report/daily.mjs";
import { createLedger } from "../src/sales/ledger.mjs";
import { loadStores } from "../src/stores/load.mjs";

test("New York late evening sales stay on their day", () => {
  const ledger = createLedger([
    { id: "n-before", store: "NYC-2", at: "2026-03-10T04:59:00Z", amountCents: 300 },
    { id: "n-open", store: "NYC-2", at: "2026-03-10T05:30:00Z", amountCents: 500 },
    { id: "n-late", store: "NYC-2", at: "2026-03-11T02:30:00Z", amountCents: 900 },
  ]);
  const stores = loadStores();
  const report = dailyReport({ ledger, stores, storeCode: "NYC-2", day: "2026-03-10" });
  assert.deepEqual(report.saleIds, ["n-open", "n-late"]);
  assert.equal(report.firstSale, "00:30");
  assert.equal(report.lastSale, "21:30");
  assert.deepEqual(dailyReport({ ledger, stores, storeCode: "NYC-2", day: "2026-03-09" }).saleIds, ["n-before"]);
});

test("documented New York example", () => {
  const ledger = createLedger([{ id: "doc", store: "NYC-2", at: "2026-03-10T23:30:00Z", amountCents: 100 }]);
  const report = dailyReport({ ledger, stores: loadStores(), storeCode: "NYC-2", day: "2026-03-10" });
  assert.deepEqual(report.saleIds, ["doc"]);
});

test("half-hour offset west of UTC", () => {
  const ledger = createLedger([
    { id: "y-late", store: "YYT-1", at: "2026-03-11T03:00:00Z", amountCents: 100 },
    { id: "y-midnight", store: "YYT-1", at: "2026-03-11T03:30:00Z", amountCents: 200 },
  ]);
  const range = rangeReport({ ledger, stores: loadStores(), storeCode: "YYT-1", from: "2026-03-10", to: "2026-03-11" });
  assert.deepEqual(range.days.map((day) => day.saleIds), [["y-late"], ["y-midnight"]]);
});
