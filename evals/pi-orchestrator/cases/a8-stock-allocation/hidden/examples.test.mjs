import assert from "node:assert/strict";
import test from "node:test";
import { allocate } from "../src/allocate.mjs";
import { loadWarehouses } from "../src/warehouses.mjs";

const origin = { x: 0, y: 0 };
const order = (id, quantity) => ({ id, sku: "BOLT", quantity, destination: origin });
const plain = (value) => JSON.parse(JSON.stringify(value));

test("example 1: fewest warehouses first", () => {
  const warehouses = loadWarehouses([
    { id: "W01", location: { x: 1, y: 0 }, stock: { BOLT: 4 } },
    { id: "W02", location: { x: 0, y: 2 }, stock: { BOLT: 4 } },
    { id: "W03", location: { x: 5, y: 4 }, stock: { BOLT: 12 } }
  ]);
  assert.deepEqual(plain(allocate(order("O-1", 10), warehouses)), {
    orderId: "O-1", status: "allocated", shipments: [{ warehouseId: "W03", quantity: 10, distance: 9 }]
  });
});

test("example 2: lowest total distance", () => {
  const warehouses = loadWarehouses([
    { id: "W01", location: { x: 2, y: 0 }, stock: { BOLT: 5 } },
    { id: "W02", location: { x: 0, y: 3 }, stock: { BOLT: 5 } },
    { id: "W03", location: { x: 1, y: 1 }, stock: { BOLT: 4 } },
    { id: "W04", location: { x: 6, y: 0 }, stock: { BOLT: 8 } }
  ]);
  assert.deepEqual(plain(allocate(order("O-2", 9), warehouses)), {
    orderId: "O-2",
    status: "allocated",
    shipments: [{ warehouseId: "W01", quantity: 5, distance: 2 }, { warehouseId: "W03", quantity: 4, distance: 2 }]
  });
});

test("example 3: lowest identifiers", () => {
  const warehouses = loadWarehouses([
    { id: "W07", location: { x: 1, y: 2 }, stock: { BOLT: 3 } },
    { id: "W05", location: { x: 2, y: 1 }, stock: { BOLT: 3 } },
    { id: "W02", location: { x: 0, y: 3 }, stock: { BOLT: 3 } },
    { id: "W01", location: { x: 3, y: 0 }, stock: { BOLT: 3 } }
  ]);
  assert.deepEqual(plain(allocate(order("O-3", 6), warehouses)), {
    orderId: "O-3",
    status: "allocated",
    shipments: [{ warehouseId: "W01", quantity: 3, distance: 3 }, { warehouseId: "W02", quantity: 3, distance: 3 }]
  });
});

const example4 = () => loadWarehouses([
  { id: "W01", location: { x: 1, y: 1 }, maxUnitsPerOrder: 5, stock: { BOLT: 20 } },
  { id: "W02", location: { x: 4, y: 4 }, stock: { BOLT: 8 } },
  { id: "W03", location: { x: 0, y: 1 }, active: false, stock: { BOLT: 30 } }
]);

test("example 4: caps and inactive warehouses", () => {
  assert.deepEqual(plain(allocate(order("O-4", 8), example4())), {
    orderId: "O-4", status: "allocated", shipments: [{ warehouseId: "W02", quantity: 8, distance: 8 }]
  });
});

test("example 5: unfillable", () => {
  assert.deepEqual(plain(allocate(order("O-5", 40), example4())), { orderId: "O-5", status: "unfillable", shipments: [] });
});
