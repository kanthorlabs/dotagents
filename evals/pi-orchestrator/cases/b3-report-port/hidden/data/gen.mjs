export function rng(seed) {
  let state = seed >>> 0;
  const next = () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  return {
    next,
    int: (min, max) => min + Math.floor(next() * (max - min + 1)),
    pick: (list) => list[Math.floor(next() * list.length)],
    chance: (share) => next() < share
  };
}

const STEMS = ["ab", "AB", "Ab", "a_", "A1", "a-", "b2", "B10", "b_x", "Zx", "zX", "m", "M", "kb", "KB"];
const JOINS = ["-", "", "_"];
const WORDS = ["Cable", "Keyboard", "wireless", "USB-C", "dock", "stand", "14 in", "black", "refurbished", "2 m", "set", "Monitor", "arm", "filter"];
const SHORT_NOTES = ["ok", "new", "late", "chk", "over"];
const MEDIUM_NOTES = ["recount", "write-off", "damaged box", "short", "see log"];

function words(random, min, max) {
  let text = random.pick(WORDS);
  while (text.length < min) text += `, ${random.pick(WORDS)}`;
  return text.slice(0, max).trimEnd();
}

function reconcileSku(random) {
  if (random.chance(0.03)) return `PALLET-${"X".repeat(random.int(18, 24))}${random.int(1, 9)}`;
  return `${random.pick(STEMS)}${random.pick(JOINS)}${random.int(1, 30)}`;
}

function reconcileName(random) {
  const draw = random.next();
  if (draw < 0.03) return null;
  if (draw < 0.7) return words(random, 3, 19);
  if (draw < 0.85) return words(random, 20, random.int(20, 24));
  return words(random, 25, random.int(25, 34));
}

function reconcileNote(random) {
  const draw = random.next();
  if (draw < 0.55) return "";
  if (draw < 0.8) return random.pick(SHORT_NOTES);
  if (draw < 0.95) return random.pick(MEDIUM_NOTES);
  return `see ticket WH-202602${random.int(10, 28)}-${random.int(100000, 999999)} again`.slice(0, random.int(25, 32));
}

export function reconcileInput(seed) {
  const random = rng(seed);
  const count = random.chance(0.05) ? 0 : random.int(1, 14);
  const positiveOnly = random.chance(0.35);
  const rows = [];
  for (let index = 0; index < count; index += 1) {
    const expected = random.chance(0.1) ? random.int(100, 20000) : random.int(0, 99);
    const delta = positiveOnly ? random.int(0, 60) : random.int(-Math.min(expected, 60), 60);
    const row = { sku: reconcileSku(random), expected, counted: expected + delta, delta, note: reconcileNote(random) };
    const name = reconcileName(random);
    if (name !== null || random.chance(0.5)) row.name = name;
    rows.push(row);
  }
  const options = random.chance(0.55) ? {} : { limit: random.int(0, count + 2) };
  return { rows, options };
}

const WAREHOUSES = ["WH-A", "WH-B", "WH-C", "WH-D"];

export function lowStockInput(seed) {
  const random = rng(seed);
  const count = random.chance(0.1) ? 0 : random.int(1, 10);
  const levels = [];
  for (let index = 0; index < count; index += 1) {
    const byWarehouse = {};
    for (const code of WAREHOUSES) if (random.chance(0.5)) byWarehouse[code] = random.int(0, 12);
    if (Object.keys(byWarehouse).length === 0) byWarehouse["WH-A"] = random.int(0, 30);
    const total = Object.values(byWarehouse).reduce((sum, quantity) => sum + quantity, 0);
    levels.push({ sku: `${random.pick(["KB", "MS", "CB"])}-${random.int(1000, 9999)}`, total, byWarehouse });
  }
  const options = random.chance(0.5) ? {} : { threshold: random.int(0, 40) };
  return { input: levels, options };
}

export function adjustmentsInput(seed) {
  const random = rng(seed);
  const count = random.chance(0.1) ? 0 : random.int(1, 10);
  const adjustments = [];
  for (let index = 0; index < count; index += 1) {
    adjustments.push({
      day: `2026-03-${String(random.int(1, 28)).padStart(2, "0")}`,
      sku: `${random.pick(["KB", "MS", "CB"])}-${random.int(1000, 9999)}`,
      warehouse: random.pick(WAREHOUSES),
      change: random.int(-400, 400),
      reason: random.chance(0.2) ? "" : words(random, 3, random.int(4, 26))
    });
  }
  return { input: adjustments, options: {} };
}

export function valuationInput(seed) {
  const random = rng(seed);
  const count = random.chance(0.1) ? 0 : random.int(1, 10);
  const items = [];
  for (let index = 0; index < count; index += 1) {
    items.push({
      sku: `${random.pick(["KB", "MS", "CB"])}-${random.int(1000, 9999)}`,
      name: words(random, 3, random.int(4, 32)),
      quantity: random.int(0, 900),
      cents: random.int(0, 250000)
    });
  }
  return { input: items, options: {} };
}

export const OTHER_INPUTS = { "low-stock": lowStockInput, adjustments: adjustmentsInput, valuation: valuationInput };
