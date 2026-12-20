import assert from "node:assert/strict";
import test from "node:test";
import { WarehouseError, availableFor, distance, loadWarehouses } from "../src/warehouses.mjs";

test("distance is the grid distance", () => {
  assert.equal(distance({ x: 3, y: -2 }, { x: -1, y: 4 }), 10);
});

test("available quantity respects the cap and the active flag", () => {
  const [capped, open, closed] = loadWarehouses([
    { id: "W01", location: { x: 0, y: 0 }, maxUnitsPerOrder: 4, stock: { BOLT: 10 } },
    { id: "W02", location: { x: 0, y: 0 }, stock: { BOLT: 10 } },
    { id: "W03", location: { x: 0, y: 0 }, active: false, stock: { BOLT: 10 } }
  ]);
  assert.equal(availableFor(capped, "BOLT"), 4);
  assert.equal(availableFor(open, "BOLT"), 10);
  assert.equal(availableFor(closed, "BOLT"), 0);
  assert.equal(availableFor(open, "NUT"), 0);
});

test("the network has at most 12 unique warehouses", () => {
  const records = Array.from({ length: 13 }, (_, index) => ({ id: `W${String(index + 1).padStart(2, "0")}`, location: { x: 0, y: 0 } }));
  assert.throws(() => loadWarehouses(records), WarehouseError);
  assert.throws(() => loadWarehouses([records[0], records[0]]), WarehouseError);
});
