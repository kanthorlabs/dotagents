const NUMERIC_TYPES = new Set(["integer", "decimal", "money"]);

export function isNumericColumn(column) {
  return NUMERIC_TYPES.has(column.type);
}

export function formatCents(cents) {
  const sign = cents < 0 ? "-" : "";
  const absolute = Math.abs(cents);
  const units = Math.floor(absolute / 100);
  const rest = String(absolute % 100).padStart(2, "0");
  return `${sign}${units}.${rest}`;
}

export function formatCell(value, column) {
  if (value === null) return "";
  switch (column.type) {
    case "integer":
      return String(value);
    case "decimal":
      return value.toFixed(column.decimals);
    case "money":
      return formatCents(value);
    case "boolean":
      return value ? "true" : "false";
    default:
      return String(value);
  }
}
