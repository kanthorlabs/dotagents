import assert from "node:assert/strict";
import test from "node:test";
import { allocate } from "../src/allocate.mjs";
import { allocateAll } from "../src/batch.mjs";
import { loadWarehouses } from "../src/warehouses.mjs";

const origin = { x: 0, y: 0 };

test("one warehouse with enough stock ships the whole order", () => {
  const warehouses = loadWarehouses([
    { id: "W01", location: { x: 9, y: 0 }, stock: { BOLT: 50 } },
    { id: "W02", location: { x: 2, y: 1 }, stock: { BOLT: 50 } }
  ]);
  const result = allocate({ id: "O-1", sku: "BOLT", quantity: 7, destination: origin }, warehouses);
  assert.deepEqual(result, { orderId: "O-1", status: "allocated", shipments: [{ warehouseId: "W02", quantity: 7, distance: 3 }] });
});

test("equal distance prefers the lower identifier", () => {
  const warehouses = loadWarehouses([
    { id: "W04", location: { x: 0, y: 2 }, stock: { BOLT: 9 } },
    { id: "W03", location: { x: 2, y: 0 }, stock: { BOLT: 9 } }
  ]);
  const result = allocate({ id: "O-2", sku: "BOLT", quantity: 9, destination: origin }, warehouses);
  assert.equal(result.shipments[0].warehouseId, "W03");
});

test("an order larger than the network stock is unfillable", () => {
  const warehouses = loadWarehouses([
    { id: "W01", location: { x: 1, y: 0 }, stock: { BOLT: 2 } },
    { id: "W02", location: { x: 0, y: 1 }, stock: { NUT: 99 } }
  ]);
  const result = allocate({ id: "O-3", sku: "BOLT", quantity: 3, destination: origin }, warehouses);
  assert.deepEqual(result, { orderId: "O-3", status: "unfillable", shipments: [] });
});

test("a batch reduces the stock between orders", () => {
  const warehouses = loadWarehouses([
    { id: "W01", location: { x: 1, y: 0 }, stock: { BOLT: 5 } },
    { id: "W02", location: { x: 4, y: 0 }, stock: { BOLT: 5 } }
  ]);
  const { results, stock } = allocateAll([
    { id: "O-1", sku: "BOLT", quantity: 4, destination: origin },
    { id: "O-2", sku: "BOLT", quantity: 4, destination: origin }
  ], warehouses);
  assert.deepEqual(results.map((result) => result.shipments[0].warehouseId), ["W01", "W02"]);
  assert.deepEqual(stock, { W01: { BOLT: 1 }, W02: { BOLT: 1 } });
});
