export function clip(text, max) {
  return text.length > max ? `${text.slice(0, max - 1)}~` : text;
}

function cellText(row, column) {
  const value = row[column.key];
  if (value === undefined || value === null) return "";
  const text = column.format ? column.format(value) : String(value);
  return column.max ? clip(text, column.max) : text;
}

export function renderTable(columns, rows, options = {}) {
  const { gap = "  ", rule = "-", emptyText = "(none)", padHeader = false } = options;
  const cells = rows.map((row) => columns.map((column) => cellText(row, column)));
  const widths = columns.map((column, index) => {
    if (column.width !== undefined) return column.width;
    return Math.max(column.title.length, ...cells.map((texts) => texts[index].length));
  });
  const pad = (text, index) => {
    return columns[index].align === "right" ? text.padStart(widths[index]) : text.padEnd(widths[index]);
  };
  const join = (texts) => texts.map(pad).join(gap);
  const header = join(columns.map((column) => column.title));
  const lines = [
    padHeader ? header : header.trimEnd(),
    widths.map((width) => rule.repeat(width)).join(gap)
  ];
  if (rows.length === 0 && emptyText !== null) lines.push(emptyText);
  for (const texts of cells) lines.push(join(texts).trimEnd());
  return `${lines.join("\n")}\n`;
}
