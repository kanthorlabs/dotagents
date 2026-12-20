import { formatCell } from "../cells.mjs";
import { registerFormat } from "../registry.mjs";
import { escapeTsv } from "./escape.mjs";

export function renderTsv(table) {
  const header = table.columns.map((column) => escapeTsv(column.label));
  const body = table.rows.map((row) => table.columns.map((column, index) => escapeTsv(formatCell(row[index], column))));
  return [header, ...body].map((fields) => `${fields.join("\t")}\n`).join("");
}

export const tsvFormat = registerFormat({
  id: "tsv",
  aliases: ["tab"],
  extension: "tsv",
  contentType: "text/tab-separated-values; charset=utf-8",
  render: renderTsv
});
