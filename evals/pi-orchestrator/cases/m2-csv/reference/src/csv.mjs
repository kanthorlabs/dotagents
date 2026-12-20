export function parseCsv(text, options = {}) {
  const rows = [];
  let row = [];
  let field = "";
  let quoted = false;
  let index = 0;
  if (text.endsWith("\r\n")) text = text.slice(0, -2);
  else if (text.endsWith("\n")) text = text.slice(0, -1);
  if (text === "") return [];
  while (index < text.length) {
    const char = text[index];
    if (quoted) {
      if (char === '"' && text[index + 1] === '"') { field += '"'; index += 2; continue; }
      if (char === '"') { quoted = false; index += 1; continue; }
      field += char; index += 1; continue;
    }
    if (char === '"' && field === "") { quoted = true; index += 1; continue; }
    if (char === ",") { row.push(field); field = ""; index += 1; continue; }
    if (char === "\n" || (char === "\r" && text[index + 1] === "\n")) {
      row.push(field); rows.push(row); row = []; field = "";
      index += char === "\r" ? 2 : 1; continue;
    }
    field += char; index += 1;
  }
  if (quoted) throw new SyntaxError("unterminated quoted field");
  row.push(field);
  rows.push(row);
  if (!options.header) return rows;
  const [header, ...records] = rows;
  return records.map((record) => {
    if (record.length !== header.length) throw new RangeError("field count");
    return Object.fromEntries(header.map((key, position) => [key, record[position]]));
  });
}
