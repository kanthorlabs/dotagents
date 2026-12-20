import assert from "node:assert/strict";
import test from "node:test";
import { allocate } from "../src/allocate.mjs";
import { allocateAll } from "../src/batch.mjs";
import { loadWarehouses } from "../src/warehouses.mjs";

const origin = { x: 0, y: 0 };
const plain = (value) => JSON.parse(JSON.stringify(value));

const network = () => loadWarehouses([
  { id: "W01", location: { x: 1, y: 0 }, stock: { BOLT: 4 } },
  { id: "W02", location: { x: 2, y: 0 }, maxUnitsPerOrder: 3, stock: { BOLT: 9 } },
  { id: "W03", location: { x: 3, y: 0 }, active: false, stock: { BOLT: 50 } }
]);

test("an order that needs every available unit is still allocated", () => {
  assert.deepEqual(plain(allocate({ id: "O-1", sku: "BOLT", quantity: 7, destination: origin }, network())), {
    orderId: "O-1",
    status: "allocated",
    shipments: [{ warehouseId: "W01", quantity: 4, distance: 1 }, { warehouseId: "W02", quantity: 3, distance: 2 }]
  });
});

test("an order beyond the available total ships nothing", () => {
  assert.deepEqual(plain(allocate({ id: "O-2", sku: "BOLT", quantity: 8, destination: origin }, network())), {
    orderId: "O-2", status: "unfillable", shipments: []
  });
});

test("an unfillable order in a batch keeps the stock for later orders", () => {
  const warehouses = network();
  const { results, stock } = allocateAll([
    { id: "O-1", sku: "BOLT", quantity: 8, destination: origin },
    { id: "O-2", sku: "BOLT", quantity: 6, destination: origin },
    { id: "O-3", sku: "BOLT", quantity: 4, destination: origin }
  ], warehouses);
  assert.deepEqual(results.map((result) => result.status), ["unfillable", "allocated", "unfillable"]);
  assert.deepEqual(plain(results[1].shipments), [{ warehouseId: "W01", quantity: 4, distance: 1 }, { warehouseId: "W02", quantity: 2, distance: 2 }]);
  assert.deepEqual(stock, { W01: { BOLT: 0 }, W02: { BOLT: 7 }, W03: { BOLT: 50 } });
  assert.equal(warehouses[0].stock.BOLT, 4);
});
