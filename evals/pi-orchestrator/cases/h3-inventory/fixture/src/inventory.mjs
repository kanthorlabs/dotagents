const stock = new Map();

function delay() {
  return new Promise((resolve) => setTimeout(resolve, 1));
}

export function setStock(sku, quantity) {
  stock.set(sku, quantity);
}

export function resetInventory() {
  stock.clear();
}

export async function getStock(sku) {
  await delay();
  return stock.get(sku) ?? 0;
}

export async function decrement(sku, quantity) {
  await delay();
  stock.set(sku, (stock.get(sku) ?? 0) - quantity);
}
