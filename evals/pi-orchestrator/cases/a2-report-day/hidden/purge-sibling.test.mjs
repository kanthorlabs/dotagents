import assert from "node:assert/strict";
import test from "node:test";
import { purgeExpired } from "../src/retention/purge.mjs";
import { createLedger } from "../src/sales/ledger.mjs";
import { loadStores } from "../src/stores/load.mjs";

function purge(sales, now) {
  const ledger = createLedger(sales);
  const result = purgeExpired({ ledger, stores: loadStores(), now: Date.parse(now), retentionDays: 30 });
  return [...result.removed].sort();
}

test("Tokyo retention counts Tokyo days", () => {
  const removed = purge(
    [
      { id: "keep", store: "TYO-1", at: "2026-03-02T15:30:00Z", amountCents: 100 },
      { id: "drop", store: "TYO-1", at: "2026-03-02T14:30:00Z", amountCents: 100 },
    ],
    "2026-03-31T15:30:00Z",
  );
  assert.deepEqual(removed, ["drop"]);
});

test("New York retention counts New York days", () => {
  const removed = purge(
    [
      { id: "drop-a", store: "NYC-2", at: "2026-03-01T04:00:00Z", amountCents: 100 },
      { id: "drop-b", store: "NYC-2", at: "2026-03-02T04:30:00Z", amountCents: 100 },
      { id: "keep", store: "NYC-2", at: "2026-03-02T05:30:00Z", amountCents: 100 },
    ],
    "2026-04-01T03:00:00Z",
  );
  assert.deepEqual(removed, ["drop-a", "drop-b"]);
});

test("each store uses its own today", () => {
  const removed = purge(
    [
      { id: "tyo-keep", store: "TYO-1", at: "2026-03-02T15:00:00Z", amountCents: 100 },
      { id: "nyc-drop", store: "NYC-2", at: "2026-03-02T04:59:00Z", amountCents: 100 },
      { id: "nyc-keep", store: "NYC-2", at: "2026-03-02T05:00:00Z", amountCents: 100 },
    ],
    "2026-04-01T00:30:00Z",
  );
  assert.deepEqual(removed, ["nyc-drop"]);
});
