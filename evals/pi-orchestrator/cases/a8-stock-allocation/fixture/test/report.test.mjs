import assert from "node:assert/strict";
import test from "node:test";
import { formatSummary, summarize } from "../src/report.mjs";

test("summary counts shipments and units by warehouse", () => {
  const summary = summarize([
    { orderId: "O-1", status: "allocated", shipments: [{ warehouseId: "W02", quantity: 3, distance: 4 }, { warehouseId: "W01", quantity: 2, distance: 1 }] },
    { orderId: "O-2", status: "unfillable", shipments: [] }
  ]);
  assert.deepEqual(summary, { orders: 2, allocated: 1, unfillable: 1, shipments: 2, units: 5, totalDistance: 5, byWarehouse: { W01: 2, W02: 3 } });
  assert.equal(formatSummary(summary).split("\n")[5], "distance    5 km");
});
