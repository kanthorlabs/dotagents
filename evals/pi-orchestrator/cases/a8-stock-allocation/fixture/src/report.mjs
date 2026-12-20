import { compareIds } from "./warehouses.mjs";

export function summarize(results) {
  const byWarehouse = new Map();
  let units = 0;
  let shipments = 0;
  let totalDistance = 0;
  let allocatedCount = 0;
  let unfillableCount = 0;
  for (const result of results) {
    if (result.status === "unfillable") {
      unfillableCount += 1;
      continue;
    }
    allocatedCount += 1;
    for (const shipment of result.shipments) {
      shipments += 1;
      units += shipment.quantity;
      totalDistance += shipment.distance;
      byWarehouse.set(shipment.warehouseId, (byWarehouse.get(shipment.warehouseId) ?? 0) + shipment.quantity);
    }
  }
  const warehouses = [...byWarehouse.entries()].sort(([left], [right]) => compareIds(left, right));
  return {
    orders: results.length,
    allocated: allocatedCount,
    unfillable: unfillableCount,
    shipments,
    units,
    totalDistance,
    byWarehouse: Object.fromEntries(warehouses)
  };
}

export function formatSummary(summary) {
  const lines = [
    `orders      ${summary.orders}`,
    `allocated   ${summary.allocated}`,
    `unfillable  ${summary.unfillable}`,
    `shipments   ${summary.shipments}`,
    `units       ${summary.units}`,
    `distance    ${summary.totalDistance} km`
  ];
  for (const [warehouseId, units] of Object.entries(summary.byWarehouse)) {
    lines.push(`  ${warehouseId}  ${String(units).padStart(5)}`);
  }
  return `${lines.join("\n")}\n`;
}
