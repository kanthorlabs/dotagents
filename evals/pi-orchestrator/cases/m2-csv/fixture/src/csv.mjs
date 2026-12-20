export function parseCsv(text, options = {}) {
  const rows = text.split("\n").filter(Boolean).map((line) => line.split(","));
  if (!options.header) return rows;
  const [header, ...records] = rows;
  return records.map((record) => Object.fromEntries(header.map((key, index) => [key, record[index]])));
}
