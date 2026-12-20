import { chooseSources, splitQuantity } from "./allocation/plan.mjs";
import { allocated, normalizeOrder, unfillable } from "./orders.mjs";
import { availableFor, distance } from "./warehouses.mjs";

export function allocate(rawOrder, warehouses) {
  const order = normalizeOrder(rawOrder);
  const sources = [];
  for (const warehouse of warehouses) {
    const available = availableFor(warehouse, order.sku);
    if (available > 0) sources.push({ id: warehouse.id, available, distance: distance(warehouse.location, order.destination) });
  }
  const chosen = chooseSources(sources, order.quantity);
  return chosen ? allocated(order.id, splitQuantity(chosen, order.quantity)) : unfillable(order.id);
}
