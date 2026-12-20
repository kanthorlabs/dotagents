import { clip } from "../render/table.mjs";

const GAP = "  ";
const NAME_LIMIT = 20;
const WIDTH_LIMIT = 24;
const FIELDS = [
  { key: "sku", title: "SKU", kind: "text" },
  { key: "name", title: "ITEM", kind: "name" },
  { key: "expected", title: "EXPECTED", kind: "quantity" },
  { key: "counted", title: "COUNTED", kind: "quantity" },
  { key: "delta", title: "DELTA", kind: "quantity" },
  { key: "note", title: "NOTE", kind: "text" }
];

function bySku(left, right) {
  const a = left.sku.toLowerCase();
  const b = right.sku.toLowerCase();
  if (a < b) return -1;
  if (a > b) return 1;
  return 0;
}

function quantityText(value, withSlot) {
  if (value < 0) return "(" + -value + ")";
  return withSlot ? value + " " : "" + value;
}

function rawText(row, field, withSlot) {
  const value = row[field.key];
  if (field.kind === "quantity") return quantityText(value, withSlot);
  return value === undefined || value === null ? "" : "" + value;
}

function stripRight(line) {
  let end = line.length;
  while (end > 0 && line[end - 1] === " ") end -= 1;
  return line.slice(0, end);
}

function place(text, field, width) {
  return field.kind === "quantity" ? text.padStart(width) : text.padEnd(width);
}

export function legacyReconcileReport(rows, options = {}) {
  const sorted = rows.slice().sort(bySku);
  const shown = options.limit === undefined ? sorted : sorted.slice(0, options.limit);
  const slots = FIELDS.map((field) => field.kind === "quantity" && shown.some((row) => row[field.key] < 0));
  const widths = FIELDS.map((field, index) => {
    let width = field.title.length;
    for (const row of shown) width = Math.max(width, rawText(row, field, slots[index]).length);
    return Math.min(width, WIDTH_LIMIT);
  });
  let header = "";
  let rule = "";
  FIELDS.forEach((field, index) => {
    const separator = index === 0 ? "" : GAP;
    header += separator + place(field.title, field, widths[index]);
    rule += separator + "-".repeat(widths[index]);
  });
  let text = header + "\n" + rule + "\n";
  if (rows.length === 0) return text;
  for (const row of shown) {
    let line = "";
    FIELDS.forEach((field, index) => {
      let cell = rawText(row, field, slots[index]);
      if (field.kind === "name") cell = clip(cell, NAME_LIMIT);
      line += (index === 0 ? "" : GAP) + place(cell, field, widths[index]);
    });
    text += stripRight(line) + "\n";
  }
  let short = 0;
  let over = 0;
  let net = 0;
  for (const row of sorted) {
    if (row.delta < 0) short += 1;
    if (row.delta > 0) over += 1;
    net += row.delta;
  }
  text += "TOTAL rows=" + sorted.length + " short=" + short + " over=" + over + " net=" + quantityText(net, false) + "\n";
  return text;
}
