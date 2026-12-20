import { formatCents } from "./cells.mjs";

function jsonValue(value, column) {
  if (value === null) return null;
  if (column.type === "money") return formatCents(value);
  return value;
}

function render(table) {
  const document = {
    title: table.title,
    columns: table.columns.map(({ key, label, type }) => ({ key, label, type })),
    rows: table.rows.map((row) =>
      Object.fromEntries(table.columns.map((column, index) => [column.key, jsonValue(row[index], column)]))
    )
  };
  return `${JSON.stringify(document, null, 2)}\n`;
}

export default {
  id: "json",
  extension: "json",
  contentType: "application/json",
  render
};
