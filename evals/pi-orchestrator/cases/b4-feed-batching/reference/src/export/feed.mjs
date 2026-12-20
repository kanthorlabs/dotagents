function validateOrders(orders) {
  const seen = new Set();
  for (const order of orders) {
    if (typeof order.id !== "string" || order.id === "") throw new TypeError("an order needs an id");
    if (seen.has(order.id)) throw new RangeError(`duplicate order id: ${order.id}`);
    seen.add(order.id);
    let last = 0;
    for (const line of order.lines) {
      if (!Number.isInteger(line.no) || line.no <= last) {
        throw new RangeError(`order ${order.id} has line numbers that do not increase`);
      }
      if (!Number.isInteger(line.quantity) || line.quantity < 1) {
        throw new RangeError(`order ${order.id} line ${line.no} needs a quantity of at least 1`);
      }
      last = line.no;
    }
  }
  return orders;
}

function unknownRow(order, line) {
  return { order: order.id, line: line.no, id: line.itemId, name: "", unit: "", quantity: line.quantity, status: "unknown" };
}

function itemRow(order, line, item) {
  return {
    order: order.id,
    line: line.no,
    id: line.itemId,
    name: item.name,
    unit: item.unit,
    quantity: line.quantity,
    status: item.status
  };
}

const BATCH_SIZE = 100;

async function fetchItems(remote, ids) {
  const items = new Map();
  for (let start = 0; start < ids.length; start += BATCH_SIZE) {
    for (const item of await remote.getMany(ids.slice(start, start + BATCH_SIZE))) {
      items.set(item.id, item);
      for (const old of item.mergedFrom ?? []) items.set(old, item);
    }
  }
  return items;
}

export async function buildFeed(orders, { remote }) {
  const lines = validateOrders(orders).flatMap((order) => order.lines.map((line) => ({ order, line })));
  const items = await fetchItems(remote, [...new Set(lines.map(({ line }) => line.itemId))]);
  return lines.map(({ order, line }) => {
    const item = items.get(line.itemId);
    return item ? itemRow(order, line, item) : unknownRow(order, line);
  });
}

export function renderFeed(rows, { separator = "|" } = {}) {
  const lines = rows.map((row) => {
    return [row.order, row.line, row.id, row.name, row.unit, row.quantity, row.status].join(separator);
  });
  const units = rows.reduce((sum, row) => sum + row.quantity, 0);
  lines.push(`#${separator}rows=${rows.length}${separator}units=${units}`);
  return lines.map((line) => `${line}\n`).join("");
}
