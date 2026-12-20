export function clip(text, max) {
  return text.length > max ? `${text.slice(0, max - 1)}~` : text;
}

function parenthesized(value, column, rows) {
  if (value < 0) return `(${-value})`;
  return rows.some((row) => row[column.key] < 0) ? `${value} ` : String(value);
}

function rawText(row, column, rows) {
  const value = row[column.key];
  if (value === undefined || value === null) return "";
  if (column.negative === "parentheses") return parenthesized(value, column, rows);
  return column.format ? column.format(value) : String(value);
}

function layout(columns, rows, widthLimit) {
  const raw = rows.map((row) => columns.map((column) => rawText(row, column, rows)));
  const cells = raw.map((texts) => texts.map((text, index) => (columns[index].max ? clip(text, columns[index].max) : text)));
  const measured = widthLimit === undefined ? cells : raw;
  const widths = columns.map((column, index) => {
    const width = Math.max(column.title.length, ...measured.map((texts) => texts[index].length));
    return widthLimit === undefined ? width : Math.min(width, widthLimit);
  });
  return { cells, widths };
}

export function renderTable(columns, rows, options = {}) {
  const { gap = "  ", rule = "-", emptyText = "(none)", widthLimit, trim = "all" } = options;
  const { cells, widths } = layout(columns, rows, widthLimit);
  const line = (texts, keep) => {
    const text = texts
      .map((cell, index) => (columns[index].align === "right" ? cell.padStart(widths[index]) : cell.padEnd(widths[index])))
      .join(gap);
    return keep ? text : text.trimEnd();
  };
  const lines = [line(columns.map((column) => column.title), trim === "rows")];
  lines.push(widths.map((width) => rule.repeat(width)).join(gap));
  if (rows.length === 0 && emptyText) lines.push(emptyText);
  for (const texts of cells) lines.push(line(texts, false));
  return lines.map((text) => `${text}\n`).join("");
}
