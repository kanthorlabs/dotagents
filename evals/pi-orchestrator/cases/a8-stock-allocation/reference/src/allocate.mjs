import { allocated, normalizeOrder, unfillable } from "./orders.mjs";
import { availableFor, compareIds, distance } from "./warehouses.mjs";

function candidatesFor(order, warehouses) {
  return warehouses
    .map((warehouse) => ({
      id: warehouse.id,
      available: availableFor(warehouse, order.sku),
      distance: distance(warehouse.location, order.destination)
    }))
    .filter((candidate) => candidate.available > 0)
    .sort((left, right) => compareIds(left.id, right.id));
}

function compareIdLists(left, right) {
  for (let index = 0; index < left.length; index += 1) {
    const order = compareIds(left[index], right[index]);
    if (order !== 0) return order;
  }
  return 0;
}

function compareSets(left, right) {
  return left.members.length - right.members.length
    || left.distance - right.distance
    || compareIdLists(left.members.map((member) => member.id), right.members.map((member) => member.id));
}

function bestSet(candidates, quantity) {
  let best = null;
  for (let mask = 1; mask < 1 << candidates.length; mask += 1) {
    const members = candidates.filter((_, index) => mask & (1 << index));
    const total = members.reduce((sum, member) => sum + member.available, 0);
    if (total < quantity) continue;
    const set = { members, distance: members.reduce((sum, member) => sum + member.distance, 0) };
    if (best === null || compareSets(set, best) < 0) best = set;
  }
  return best;
}

function shipmentsFrom(members, quantity) {
  const ordered = [...members].sort((left, right) => left.distance - right.distance || compareIds(left.id, right.id));
  const shipments = [];
  let remaining = quantity;
  for (const member of ordered) {
    if (remaining === 0) break;
    const taken = Math.min(member.available, remaining);
    shipments.push({ warehouseId: member.id, quantity: taken, distance: member.distance });
    remaining -= taken;
  }
  return shipments;
}

export function allocate(rawOrder, warehouses) {
  const order = normalizeOrder(rawOrder);
  const best = bestSet(candidatesFor(order, warehouses), order.quantity);
  if (!best) return unfillable(order.id);
  return allocated(order.id, shipmentsFrom(best.members, order.quantity));
}
