function available(record, sku) {
  if (record.active === false) return 0;
  const stock = record.stock?.[sku] ?? 0;
  return record.maxUnitsPerOrder == null ? stock : Math.min(stock, record.maxUnitsPerOrder);
}

function key(set) {
  return [set.length, set.reduce((sum, item) => sum + item.distance, 0), set.map((item) => item.id).sort()];
}

function better(left, right) {
  const [leftSize, leftDistance, leftIds] = key(left);
  const [rightSize, rightDistance, rightIds] = key(right);
  if (leftSize !== rightSize) return leftSize < rightSize;
  if (leftDistance !== rightDistance) return leftDistance < rightDistance;
  for (let index = 0; index < leftIds.length; index += 1) {
    if (leftIds[index] !== rightIds[index]) return leftIds[index] < rightIds[index];
  }
  return false;
}

export function oracleAllocate(order, records) {
  const items = records.map((record) => ({
    id: record.id,
    available: available(record, order.sku),
    distance: Math.abs(record.location.x - order.destination.x) + Math.abs(record.location.y - order.destination.y)
  }));
  let best = null;
  for (let mask = 1; mask < 2 ** items.length; mask += 1) {
    const set = items.filter((_, index) => Math.floor(mask / 2 ** index) % 2 === 1);
    if (set.reduce((sum, item) => sum + item.available, 0) < order.quantity) continue;
    if (best === null || better(set, best)) best = set;
  }
  if (best === null) return { orderId: order.id, status: "unfillable", shipments: [] };
  const ordered = [...best].sort((left, right) => left.distance - right.distance || (left.id < right.id ? -1 : 1));
  const shipments = [];
  let remaining = order.quantity;
  for (const item of ordered) {
    const quantity = Math.min(item.available, remaining);
    if (quantity > 0) shipments.push({ warehouseId: item.id, quantity, distance: item.distance });
    remaining -= quantity;
  }
  return { orderId: order.id, status: "allocated", shipments };
}
