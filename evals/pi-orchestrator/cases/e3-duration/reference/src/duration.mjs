const UNITS = [["d", 86400000], ["h", 3600000], ["m", 60000], ["s", 1000], ["ms", 1]];

export function parseDuration(text) {
  const parts = text.trim().split(/(?<=[a-z])\s*(?=\d)/);
  if (parts[0] === "") throw new SyntaxError("empty");
  let total = 0;
  let index = 0;
  for (const raw of parts.flatMap((part) => part.match(/\d+(?:ms|[dhms])|./g) ?? [])) {
    const match = /^(\d+)(ms|[dhms])$/.exec(raw);
    if (!match) throw new SyntaxError(raw);
    const position = UNITS.findIndex(([unit]) => unit === match[2]);
    if (position < index) throw new SyntaxError(raw);
    index = position + 1;
    total += Number(match[1]) * UNITS[position][1];
  }
  return total;
}
