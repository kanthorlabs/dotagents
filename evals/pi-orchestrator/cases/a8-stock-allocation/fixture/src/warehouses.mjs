export const MAX_WAREHOUSES = 12;

const ID_PATTERN = /^W\d{2}$/;
const SKU_PATTERN = /^[A-Z][A-Z0-9-]{1,23}$/;

export class WarehouseError extends Error {
  constructor(message) {
    super(message);
    this.name = "WarehouseError";
  }
}

function isNonNegativeInteger(value) {
  return Number.isInteger(value) && value >= 0;
}

function normalizeLocation(id, location) {
  if (!location || !Number.isInteger(location.x) || !Number.isInteger(location.y)) {
    throw new WarehouseError(`warehouse ${id} needs integer x and y`);
  }
  return Object.freeze({ x: location.x, y: location.y });
}

function normalizeStock(id, stock = {}) {
  const entries = Object.entries(stock).map(([sku, quantity]) => {
    if (!SKU_PATTERN.test(sku)) throw new WarehouseError(`warehouse ${id} has invalid sku ${sku}`);
    if (!isNonNegativeInteger(quantity)) throw new WarehouseError(`warehouse ${id} has invalid stock for ${sku}`);
    return [sku, quantity];
  });
  return Object.freeze(Object.fromEntries(entries));
}

function normalizeCap(id, cap) {
  if (cap === undefined || cap === null) return null;
  if (!Number.isInteger(cap) || cap < 1) throw new WarehouseError(`warehouse ${id} has invalid maxUnitsPerOrder`);
  return cap;
}

export function normalizeWarehouse(raw) {
  if (!raw || typeof raw !== "object") throw new WarehouseError("warehouse must be an object");
  if (!ID_PATTERN.test(raw.id ?? "")) throw new WarehouseError(`invalid warehouse id ${raw.id}`);
  return Object.freeze({
    id: raw.id,
    name: typeof raw.name === "string" && raw.name.trim() !== "" ? raw.name.trim() : raw.id,
    location: normalizeLocation(raw.id, raw.location),
    active: raw.active === undefined ? true : raw.active === true,
    maxUnitsPerOrder: normalizeCap(raw.id, raw.maxUnitsPerOrder),
    stock: normalizeStock(raw.id, raw.stock)
  });
}

export function loadWarehouses(records) {
  if (!Array.isArray(records)) throw new WarehouseError("warehouses must be an array");
  if (records.length > MAX_WAREHOUSES) throw new WarehouseError(`at most ${MAX_WAREHOUSES} warehouses`);
  const seen = new Set();
  return Object.freeze(records.map((record) => {
    const warehouse = normalizeWarehouse(record);
    if (seen.has(warehouse.id)) throw new WarehouseError(`duplicate warehouse ${warehouse.id}`);
    seen.add(warehouse.id);
    return warehouse;
  }));
}

export function distance(location, destination) {
  return Math.abs(location.x - destination.x) + Math.abs(location.y - destination.y);
}

export function stockOf(warehouse, sku) {
  return warehouse.stock[sku] ?? 0;
}

export function availableFor(warehouse, sku) {
  if (!warehouse.active) return 0;
  const stock = stockOf(warehouse, sku);
  return warehouse.maxUnitsPerOrder === null ? stock : Math.min(stock, warehouse.maxUnitsPerOrder);
}

export function withStock(warehouse, sku, quantity) {
  if (!isNonNegativeInteger(quantity)) throw new WarehouseError(`invalid stock for ${sku}`);
  return Object.freeze({ ...warehouse, stock: Object.freeze({ ...warehouse.stock, [sku]: quantity }) });
}

export function compareIds(left, right) {
  if (left < right) return -1;
  if (left > right) return 1;
  return 0;
}
