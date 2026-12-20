import { toMillis } from "../lib/time.mjs";

export class SaleError extends Error {
  constructor(message) {
    super(message);
    this.name = "SaleError";
  }
}

function normalizeSale(sale) {
  if (typeof sale?.id !== "string" || sale.id === "") throw new SaleError("A sale needs an id");
  if (typeof sale.store !== "string") throw new SaleError(`Sale ${sale.id}: missing store`);
  if (!Number.isInteger(sale.amountCents)) throw new SaleError(`Sale ${sale.id}: amount must be whole cents`);
  const items = Array.isArray(sale.items) ? sale.items.map((item) => ({ sku: item.sku, quantity: item.quantity })) : [];
  return Object.freeze({ id: sale.id, store: sale.store, at: toMillis(sale.at), amountCents: sale.amountCents, items });
}

export function createLedger(initial = []) {
  const sales = new Map();

  const ledger = {
    add(sale) {
      const normalized = normalizeSale(sale);
      if (sales.has(normalized.id)) throw new SaleError(`Duplicate sale ${normalized.id}`);
      sales.set(normalized.id, normalized);
      return normalized;
    },

    forStore(code) {
      return [...sales.values()].filter((sale) => sale.store === code).sort((a, b) => a.at - b.at);
    },

    all() {
      return [...sales.values()].sort((a, b) => a.at - b.at);
    },

    remove(ids) {
      let removed = 0;
      for (const id of ids) if (sales.delete(id)) removed += 1;
      return removed;
    },

    size() {
      return sales.size;
    },
  };

  for (const sale of initial) ledger.add(sale);
  return ledger;
}
