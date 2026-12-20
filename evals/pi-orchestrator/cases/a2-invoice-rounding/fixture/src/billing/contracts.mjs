const contracts = new Map();

const DEFAULT_CONTRACTS = [
  ["ACME-7", { discountPercent: 15, taxPercent: 0, currency: "EUR" }],
  ["BOLT-2", { discountPercent: 0, taxPercent: 8, currency: "EUR" }],
  ["CRAN-4", { discountPercent: 12.5, taxPercent: 20, currency: "EUR" }],
  ["DUNE-9", { discountPercent: -5, taxPercent: 10, currency: "EUR" }],
  ["EMBR-3", { discountPercent: 7, taxPercent: 19, currency: "EUR" }],
];

const CUSTOMER_PATTERN = /^[A-Z]{4}-\d{1,4}$/;
const CURRENCIES = new Set(["EUR", "USD", "GBP"]);

export class ContractError extends Error {
  constructor(message) {
    super(message);
    this.name = "ContractError";
  }
}

function readPercent(value, field, customerId) {
  const number = typeof value === "number" ? value : Number(String(value).trim());
  if (!Number.isFinite(number) || number > 100) {
    throw new ContractError(`${customerId}: invalid ${field} ${value}`);
  }
  return number;
}

export function registerContract(customerId, terms) {
  if (!CUSTOMER_PATTERN.test(customerId)) throw new ContractError(`Invalid customer id: ${customerId}`);
  const currency = terms.currency ?? "EUR";
  if (!CURRENCIES.has(currency)) throw new ContractError(`${customerId}: unsupported currency ${currency}`);
  const contract = Object.freeze({
    customerId,
    discountPercent: readPercent(terms.discountPercent ?? 0, "discount", customerId),
    taxPercent: readPercent(terms.taxPercent ?? 0, "tax", customerId),
    currency,
  });
  contracts.set(customerId, contract);
  return contract;
}

export function importContracts(text) {
  const imported = [];
  for (const [index, raw] of text.split("\n").entries()) {
    const row = raw.trim();
    if (row === "" || row.startsWith("#")) continue;
    const cells = row.split(";").map((cell) => cell.trim());
    if (cells.length !== 4) throw new ContractError(`Row ${index + 1}: expected 4 cells`);
    const [customerId, discountPercent, taxPercent, currency] = cells;
    imported.push(registerContract(customerId, { discountPercent, taxPercent, currency }));
  }
  return imported;
}

export function contractFor(customerId) {
  return contracts.get(customerId);
}

export function resetContracts() {
  contracts.clear();
  for (const [customerId, terms] of DEFAULT_CONTRACTS) registerContract(customerId, terms);
}

resetContracts();
