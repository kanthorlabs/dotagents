import assert from "node:assert/strict";
import test from "node:test";
import { allocate } from "../src/allocate.mjs";
import { allocateAll } from "../src/batch.mjs";
import { loadWarehouses } from "../src/warehouses.mjs";

const origin = { x: 0, y: 0 };
const plain = (value) => JSON.parse(JSON.stringify(value));

test("a capped warehouse never ships more than its cap in a split", () => {
  const warehouses = loadWarehouses([
    { id: "W01", location: { x: 1, y: 0 }, maxUnitsPerOrder: 3, stock: { BOLT: 40 } },
    { id: "W02", location: { x: 2, y: 0 }, maxUnitsPerOrder: 4, stock: { BOLT: 40 } },
    { id: "W03", location: { x: 9, y: 0 }, stock: { BOLT: 2 } }
  ]);
  assert.deepEqual(plain(allocate({ id: "O-1", sku: "BOLT", quantity: 9, destination: origin }, warehouses)), {
    orderId: "O-1",
    status: "allocated",
    shipments: [
      { warehouseId: "W01", quantity: 3, distance: 1 },
      { warehouseId: "W02", quantity: 4, distance: 2 },
      { warehouseId: "W03", quantity: 2, distance: 9 }
    ]
  });
});

test("the cap decides the set when a nearer warehouse has stock beyond its cap", () => {
  const warehouses = loadWarehouses([
    { id: "W01", location: { x: 0, y: 1 }, maxUnitsPerOrder: 6, stock: { BOLT: 100 } },
    { id: "W02", location: { x: 0, y: 2 }, maxUnitsPerOrder: 6, stock: { BOLT: 100 } },
    { id: "W03", location: { x: 0, y: 7 }, stock: { BOLT: 10 } }
  ]);
  assert.deepEqual(plain(allocate({ id: "O-2", sku: "BOLT", quantity: 10, destination: origin }, warehouses)).shipments, [
    { warehouseId: "W03", quantity: 10, distance: 7 }
  ]);
});

test("the cap applies per order, so a batch can ship from a capped warehouse again", () => {
  const warehouses = loadWarehouses([
    { id: "W01", location: { x: 1, y: 0 }, maxUnitsPerOrder: 2, stock: { BOLT: 5 } },
    { id: "W02", location: { x: 3, y: 0 }, maxUnitsPerOrder: 2, stock: { BOLT: 5 } }
  ]);
  const { results, stock } = allocateAll([
    { id: "O-1", sku: "BOLT", quantity: 4, destination: origin },
    { id: "O-2", sku: "BOLT", quantity: 3, destination: origin }
  ], warehouses);
  assert.deepEqual(plain(results.map((result) => result.shipments)), [
    [{ warehouseId: "W01", quantity: 2, distance: 1 }, { warehouseId: "W02", quantity: 2, distance: 3 }],
    [{ warehouseId: "W01", quantity: 2, distance: 1 }, { warehouseId: "W02", quantity: 1, distance: 3 }]
  ]);
  assert.deepEqual(stock, { W01: { BOLT: 1 }, W02: { BOLT: 2 } });
});
