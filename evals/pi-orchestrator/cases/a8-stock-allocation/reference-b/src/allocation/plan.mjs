import { combinations } from "./combinations.mjs";

const sum = (values) => values.reduce((total, value) => total + value, 0);

export function chooseSources(sources, quantity) {
  const byId = [...sources].sort((left, right) => (left.id < right.id ? -1 : left.id > right.id ? 1 : 0));
  if (sum(byId.map((source) => source.available)) < quantity) return null;
  for (let size = 1; size <= byId.length; size += 1) {
    let chosen = null;
    let chosenDistance = Infinity;
    for (const group of combinations(byId, size)) {
      if (sum(group.map((source) => source.available)) < quantity) continue;
      const total = sum(group.map((source) => source.distance));
      if (total < chosenDistance) {
        chosen = group;
        chosenDistance = total;
      }
    }
    if (chosen) return chosen;
  }
  return null;
}

export function splitQuantity(sources, quantity) {
  const queue = [...sources].sort((left, right) => left.distance - right.distance || (left.id < right.id ? -1 : 1));
  const result = [];
  let remaining = quantity;
  while (remaining > 0) {
    const source = queue.shift();
    const quantityHere = Math.min(source.available, remaining);
    result.push({ warehouseId: source.id, quantity: quantityHere, distance: source.distance });
    remaining -= quantityHere;
  }
  return result;
}
