const GAP = "  ";

function width(text) {
  return [...text].length;
}

function pad(text, size, align) {
  const missing = Math.max(0, size - width(text));
  return align === "right" ? `${" ".repeat(missing)}${text}` : `${text}${" ".repeat(missing)}`;
}

export function renderTable(columns, rows, footer) {
  const allRows = footer ? [...rows, footer] : rows;
  const widths = columns.map((column, index) =>
    Math.max(width(column.label), ...allRows.map((row) => width(row[index])))
  );
  const line = (cells) =>
    cells.map((cell, index) => pad(cell, widths[index], columns[index].align)).join(GAP).trimEnd();
  const output = [line(columns.map((column) => column.label))];
  output.push(widths.map((size) => "-".repeat(size)).join(GAP));
  rows.forEach((row) => output.push(line(row)));
  if (footer) {
    output.push(widths.map((size) => "=".repeat(size)).join(GAP));
    output.push(line(footer));
  }
  return output.join("\n");
}
