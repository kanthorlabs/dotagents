import { decrement, getStock } from "./inventory.mjs";

export class InsufficientStockError extends Error {}

const locks = new Map();

function withLock(sku, action) {
  const previous = locks.get(sku) ?? Promise.resolve();
  const current = previous.then(action, action);
  locks.set(sku, current.catch(() => undefined));
  return current;
}

export async function reserve(sku, quantity, { tags = [] } = {}) {
  if (!Number.isInteger(quantity) || quantity < 1) throw new RangeError("quantity");
  return withLock(sku, async () => {
    const available = await getStock(sku);
    if (available < quantity) throw new InsufficientStockError(`Insufficient stock for ${sku}`);
    await decrement(sku, quantity);
    return { sku, quantity, tags: [...tags, `reserved:${sku}`] };
  });
}
