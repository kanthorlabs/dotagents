import { loadOrders } from "./store.mjs";
import { orderTotalCents } from "./order.mjs";

function inRange(order, from, to) {
  const time = Date.parse(order.placedAt);
  if (from !== undefined && time < Date.parse(from)) return false;
  if (to !== undefined && time >= Date.parse(to)) return false;
  return true;
}

export function queryOrders(path, { customer, status, from, to } = {}) {
  return loadOrders(path).filter((order) => {
    if (customer !== undefined && order.customer !== customer) return false;
    if (status !== undefined && order.status !== status) return false;
    return inRange(order, from, to);
  });
}

export function customerSummaries(path) {
  const summaries = new Map();
  for (const order of loadOrders(path)) {
    const summary = summaries.get(order.customer) ?? { customer: order.customer, orders: 0, paidCents: 0, firstOrderAt: order.placedAt, lastOrderAt: order.placedAt };
    summary.orders += 1;
    if (order.status === "paid") summary.paidCents += orderTotalCents(order);
    if (order.placedAt < summary.firstOrderAt) summary.firstOrderAt = order.placedAt;
    if (order.placedAt > summary.lastOrderAt) summary.lastOrderAt = order.placedAt;
    summaries.set(order.customer, summary);
  }
  return [...summaries.values()].sort((left, right) => right.paidCents - left.paidCents || (left.customer < right.customer ? -1 : 1));
}

export function topSkus(path, limit = 5) {
  const quantities = new Map();
  for (const order of loadOrders(path)) {
    if (order.status === "cancelled") continue;
    for (const line of order.lines) quantities.set(line.sku, (quantities.get(line.sku) ?? 0) + line.quantity);
  }
  return [...quantities.entries()]
    .sort(([leftSku, left], [rightSku, right]) => right - left || (leftSku < rightSku ? -1 : 1))
    .slice(0, limit)
    .map(([sku, quantity]) => ({ sku, quantity }));
}
