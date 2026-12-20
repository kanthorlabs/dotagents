import { SaleError } from "./ledger.mjs";

const HEADER = ["id", "store", "at", "amount", "items"];
const AMOUNT_PATTERN = /^(\d+)\.(\d{2})$/;
const TIMESTAMP_PATTERN = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/;

function parseAmount(text, id) {
  const match = AMOUNT_PATTERN.exec(text);
  if (!match) throw new SaleError(`Sale ${id}: invalid amount ${text}`);
  return Number(match[1]) * 100 + Number(match[2]);
}

function parseItems(text, id) {
  if (text === "") return [];
  return text.split(";").map((entry) => {
    const [sku, quantityText] = entry.split(":");
    const quantity = Number(quantityText);
    if (!sku || !Number.isInteger(quantity) || quantity < 1) throw new SaleError(`Sale ${id}: invalid item ${entry}`);
    return { sku, quantity };
  });
}

export function parseSalesCsv(text) {
  const rows = text.split("\n").map((row) => row.trim()).filter((row) => row !== "");
  if (rows.length === 0) return [];
  const header = rows[0].split(",");
  if (header.join(",") !== HEADER.join(",")) throw new SaleError(`Unexpected header ${rows[0]}`);
  return rows.slice(1).map((row) => {
    const cells = row.split(",");
    if (cells.length !== HEADER.length) throw new SaleError(`Malformed row ${row}`);
    const [id, store, at, amount, items] = cells;
    if (!TIMESTAMP_PATTERN.test(at)) throw new SaleError(`Sale ${id}: timestamp must be UTC`);
    return { id, store, at, amountCents: parseAmount(amount, id), items: parseItems(items, id) };
  });
}

export function importSales(ledger, text) {
  const sales = parseSalesCsv(text);
  const skipped = [];
  let imported = 0;
  for (const sale of sales) {
    try {
      ledger.add(sale);
      imported += 1;
    } catch (error) {
      if (!(error instanceof SaleError)) throw error;
      skipped.push({ id: sale.id, reason: error.message });
    }
  }
  return { imported, skipped };
}
