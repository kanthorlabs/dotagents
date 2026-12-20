import { decrement, getStock } from "./inventory.mjs";

const DEFAULT_OPTIONS = { tags: [] };

export async function reserve(sku, quantity, options = DEFAULT_OPTIONS) {
  const available = await getStock(sku);
  if (available < quantity) throw new Error(`Insufficient stock for ${sku}`);
  await decrement(sku, quantity);
  const tags = options.tags || DEFAULT_OPTIONS.tags;
  tags.push(`reserved:${sku}`);
  return { sku, quantity, tags };
}
