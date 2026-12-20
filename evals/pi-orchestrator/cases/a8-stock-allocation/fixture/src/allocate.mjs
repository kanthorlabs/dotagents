import { allocated, normalizeOrder, unfillable } from "./orders.mjs";
import { availableFor, compareIds, distance } from "./warehouses.mjs";

function candidatesFor(order, warehouses) {
  return warehouses.map((warehouse) => ({
    warehouse,
    available: availableFor(warehouse, order.sku),
    distance: distance(warehouse.location, order.destination)
  }));
}

function byDistanceThenId(left, right) {
  return left.distance - right.distance || compareIds(left.warehouse.id, right.warehouse.id);
}

export function allocate(rawOrder, warehouses) {
  const order = normalizeOrder(rawOrder);
  const [best] = candidatesFor(order, warehouses)
    .filter((candidate) => candidate.available >= order.quantity)
    .sort(byDistanceThenId);
  if (!best) return unfillable(order.id);
  return allocated(order.id, [{ warehouseId: best.warehouse.id, quantity: order.quantity, distance: best.distance }]);
}
