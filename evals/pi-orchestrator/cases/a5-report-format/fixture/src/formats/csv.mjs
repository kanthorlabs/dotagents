import { formatCell } from "./cells.mjs";

const SPECIAL = /["\r\n]/;

export function quoteField(text, delimiter = ",") {
  const plain = !SPECIAL.test(text) && !text.includes(delimiter) && text.trim() === text;
  if (plain) return text;
  return `"${text.replaceAll('"', '""')}"`;
}

export function writeDelimited(table, { delimiter = ",", newline = "\r\n", header = "key" } = {}) {
  const lines = [table.columns.map((column) => quoteField(column[header], delimiter)).join(delimiter)];
  for (const row of table.rows) {
    const cells = row.map((value, index) => quoteField(formatCell(value, table.columns[index]), delimiter));
    lines.push(cells.join(delimiter));
  }
  return `${lines.join(newline)}${newline}`;
}

export default {
  id: "csv",
  extension: "csv",
  contentType: "text/csv; charset=utf-8",
  render: (table) => writeDelimited(table)
};
