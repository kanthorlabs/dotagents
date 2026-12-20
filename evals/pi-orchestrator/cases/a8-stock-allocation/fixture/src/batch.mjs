import { allocate } from "./allocate.mjs";
import { normalizeOrder } from "./orders.mjs";
import { stockOf, withStock } from "./warehouses.mjs";

function stockSnapshot(warehouses) {
  return Object.fromEntries(warehouses.map((warehouse) => [warehouse.id, { ...warehouse.stock }]));
}

function applyShipments(warehouses, sku, shipments) {
  const shipped = new Map(shipments.map((shipment) => [shipment.warehouseId, shipment.quantity]));
  return warehouses.map((warehouse) => {
    const quantity = shipped.get(warehouse.id);
    if (quantity === undefined) return warehouse;
    return withStock(warehouse, sku, stockOf(warehouse, sku) - quantity);
  });
}

export function allocateAll(orders, warehouses) {
  let current = [...warehouses];
  const results = [];
  for (const rawOrder of orders) {
    const order = normalizeOrder(rawOrder);
    const result = allocate(order, current);
    results.push(result);
    if (result.status === "allocated") current = applyShipments(current, order.sku, result.shipments);
  }
  return { results, stock: stockSnapshot(current) };
}
