import { decrement, getStock } from "./inventory.mjs";

export class InsufficientStockError extends Error {
  constructor(sku) {
    super(`Insufficient stock for ${sku}`);
    this.name = "InsufficientStockError";
  }
}

const queues = new Map();

async function exclusive(sku, work) {
  while (queues.has(sku)) await queues.get(sku);
  let release;
  queues.set(sku, new Promise((resolve) => { release = resolve; }));
  try {
    return await work();
  } finally {
    queues.delete(sku);
    release();
  }
}

export async function reserve(sku, quantity, options = {}) {
  if (typeof quantity !== "number" || !Number.isInteger(quantity) || quantity < 1) {
    throw new RangeError("quantity must be an integer of at least 1");
  }
  const tags = Array.isArray(options.tags) ? options.tags.slice() : [];
  return exclusive(sku, async () => {
    if ((await getStock(sku)) < quantity) throw new InsufficientStockError(sku);
    await decrement(sku, quantity);
    tags.push(`reserved:${sku}`);
    return { sku, quantity, tags };
  });
}
