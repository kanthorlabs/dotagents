import { createRemote } from "./remote.mjs";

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

function shuffle(list, random) {
  const copy = [...list];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const other = random.int(0, index);
    [copy[index], copy[other]] = [copy[other], copy[index]];
  }
  return copy;
}

const KINDS = ["Cable", "Keyboard", "Mouse", "Dock", "Stand", "Hub", "Adapter", "Charger", "Headset", "Label roll"];
const UNITS = ["pc", "box", "m", "roll"];

function buildCatalog() {
  const random = rng(20260301);
  const items = [];
  for (let index = 0; index < 340; index += 1) {
    items.push({
      id: `IT-${1000 + index * 3}`,
      name: `${random.pick(KINDS)} ${random.int(10, 99)}${random.pick(["", " black", " XL", ", 2 m"])}`,
      unit: random.pick(UNITS),
      status: random.chance(0.15) ? "discontinued" : "active"
    });
  }
  const shuffled = shuffle(items, random);
  let old = 100;
  for (let index = 0; index < shuffled.length; index += 11) {
    const count = index % 3 === 0 ? 2 : 1;
    shuffled[index].mergedFrom = Array.from({ length: count }, () => `IT-0${(old += 7)}`);
  }
  return shuffled;
}

export const CATALOG = buildCatalog();
export const KNOWN_IDS = CATALOG.map((item) => item.id);
export const MERGED = CATALOG.filter((item) => item.mergedFrom);
export const OLD_IDS = MERGED.flatMap((item) => item.mergedFrom);

export function unknownId(number) {
  return `IT-9${String(number).padStart(4, "0")}`;
}

export function newRemote() {
  return createRemote({ items: structuredClone(CATALOG) });
}

export function ordersOf(ids, { perOrder = 7, quantity = (index) => 1 + (index % 9) } = {}) {
  const orders = [];
  ids.forEach((itemId, index) => {
    if (index % perOrder === 0) orders.push({ id: `SO-${7000 + orders.length}`, lines: [] });
    const order = orders.at(-1);
    order.lines.push({ no: order.lines.length + 1, itemId, quantity: quantity(index) });
  });
  return orders;
}

export function distinctIds(orders) {
  return new Set(orders.flatMap((order) => order.lines.map((line) => line.itemId))).size;
}

export async function expectedRows(orders) {
  const remote = newRemote();
  const rows = [];
  for (const order of orders) {
    for (const line of order.lines) {
      const item = await remote.get(line.itemId);
      rows.push({
        order: order.id,
        line: line.no,
        id: line.itemId,
        name: item ? item.name : "",
        unit: item ? item.unit : "",
        quantity: line.quantity,
        status: item ? item.status : "unknown"
      });
    }
  }
  return rows;
}

export function rowsText(rows) {
  return rows.map((row) => [row.order, row.line, row.id, row.name, row.unit, row.quantity, row.status].join("|")).join("\n");
}

function poolSize(random) {
  const draw = random.next();
  if (draw < 0.04) return 0;
  if (draw < 0.7) return random.int(1, 30);
  if (draw < 0.9) return random.int(90, 125);
  return random.int(190, 280);
}

export function orderSet(seed) {
  const random = rng(seed);
  const size = poolSize(random);
  const pool = [];
  const known = shuffle(KNOWN_IDS, random);
  for (let index = 0; pool.length < size; index += 1) {
    const draw = random.next();
    if (draw < 0.08) pool.push(unknownId(random.int(1, 9999)));
    else if (draw < 0.2) {
      const merged = random.pick(MERGED);
      pool.push(random.pick(merged.mergedFrom));
      if (random.chance(0.4)) pool.push(merged.id);
    } else pool.push(known[index % known.length]);
  }
  const lines = [...pool];
  const repeats = size === 0 ? 0 : random.int(0, Math.ceil(size / 3));
  for (let index = 0; index < repeats; index += 1) lines.push(random.pick(pool));
  const mixed = shuffle(lines, random);
  const orders = [];
  let position = 0;
  while (position < mixed.length) {
    const count = random.int(1, 9);
    const order = { id: `SO-${seed}-${orders.length + 1}`, lines: [] };
    let no = 0;
    for (const itemId of mixed.slice(position, position + count)) {
      no += random.chance(0.15) ? 2 : 1;
      order.lines.push({ no, itemId, quantity: random.int(1, 40) });
    }
    orders.push(order);
    position += count;
    if (random.chance(0.05)) orders.push({ id: `SO-${seed}-${orders.length + 1}`, lines: [] });
  }
  return orders;
}
