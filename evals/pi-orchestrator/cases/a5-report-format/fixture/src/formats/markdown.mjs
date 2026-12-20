import { formatCell, isNumericColumn } from "./cells.mjs";

function escapeCell(text) {
  return text
    .replaceAll("\\", "\\\\")
    .replaceAll("|", "\\|")
    .replace(/\r\n|\r|\n/g, "<br>");
}

function row(cells) {
  return `| ${cells.join(" | ")} |`;
}

function render(table) {
  const lines = [
    `# ${escapeCell(table.title)}`,
    "",
    row(table.columns.map((column) => escapeCell(column.label))),
    row(table.columns.map((column) => (isNumericColumn(column) ? "---:" : "---")))
  ];
  for (const values of table.rows) {
    lines.push(row(values.map((value, index) => escapeCell(formatCell(value, table.columns[index])))));
  }
  return `${lines.join("\n")}\n`;
}

export default {
  id: "markdown",
  aliases: ["md"],
  extension: "md",
  contentType: "text/markdown; charset=utf-8",
  render
};
