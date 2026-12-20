import { formatCell } from "./cells.mjs";

const ESCAPES = { "\\": "\\\\", "\t": "\\t", "\n": "\\n", "\r": "\\r" };

export function escapeField(text) {
  return text.replace(/[\\\t\n\r]/g, (character) => ESCAPES[character]);
}

function render(table) {
  const lines = [table.columns.map((column) => escapeField(column.label)).join("\t")];
  for (const row of table.rows) {
    lines.push(row.map((value, index) => escapeField(formatCell(value, table.columns[index]))).join("\t"));
  }
  return `${lines.join("\n")}\n`;
}

export default {
  id: "tsv",
  aliases: ["tab"],
  extension: "tsv",
  contentType: "text/tab-separated-values; charset=utf-8",
  render
};
