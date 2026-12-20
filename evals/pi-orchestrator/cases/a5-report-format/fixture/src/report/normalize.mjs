import { ExportError } from "../errors.mjs";

const COLUMN_TYPES = new Set(["string", "integer", "decimal", "money", "date", "boolean"]);
const DATE_ONLY = /^\d{4}-\d{2}-\d{2}$/;
const DATE_TIME = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2}(\.\d+)?)?(Z|[+-]\d{2}:\d{2})$/;

function invalidValue(column, rowIndex, value) {
  return new ExportError(
    "invalid_value",
    `Row ${rowIndex}: value ${JSON.stringify(value)} is not a valid ${column.type} for column ${column.key}`
  );
}

function normalizeColumn(column, index) {
  if (!column || typeof column.key !== "string" || column.key.length === 0) {
    throw new ExportError("invalid_column", `Column ${index} has no key`);
  }
  const type = column.type ?? "string";
  if (!COLUMN_TYPES.has(type)) {
    throw new ExportError("invalid_column", `Column ${column.key} has unknown type ${type}`);
  }
  let decimals = 0;
  if (type === "money") decimals = 2;
  if (type === "decimal") decimals = column.decimals ?? 2;
  if (!Number.isInteger(decimals) || decimals < 0 || decimals > 6) {
    throw new ExportError("invalid_column", `Column ${column.key} has invalid decimals ${column.decimals}`);
  }
  return Object.freeze({
    key: column.key,
    label: typeof column.label === "string" && column.label.length > 0 ? column.label : column.key,
    type,
    decimals
  });
}

function normalizeDate(value, column, rowIndex) {
  if (value instanceof Date) {
    if (Number.isNaN(value.getTime())) throw invalidValue(column, rowIndex, value);
    return value.toISOString().slice(0, 10);
  }
  if (typeof value === "string" && DATE_ONLY.test(value)) return value;
  if (typeof value === "string" && DATE_TIME.test(value)) {
    const parsed = new Date(value);
    if (Number.isNaN(parsed.getTime())) throw invalidValue(column, rowIndex, value);
    return parsed.toISOString().slice(0, 10);
  }
  throw invalidValue(column, rowIndex, value);
}

function normalizeValue(value, column, rowIndex) {
  if (value === null || value === undefined) return null;
  switch (column.type) {
    case "string":
      return String(value);
    case "integer": {
      const number = typeof value === "string" && value.trim() !== "" ? Number(value) : value;
      if (!Number.isSafeInteger(number)) throw invalidValue(column, rowIndex, value);
      return number;
    }
    case "decimal": {
      const number = typeof value === "string" && value.trim() !== "" ? Number(value) : value;
      if (typeof number !== "number" || !Number.isFinite(number)) throw invalidValue(column, rowIndex, value);
      return number;
    }
    case "money":
      if (!Number.isSafeInteger(value)) throw invalidValue(column, rowIndex, value);
      return value;
    case "date":
      return normalizeDate(value, column, rowIndex);
    case "boolean":
      if (typeof value === "boolean") return value;
      if (value === "true" || value === "false") return value === "true";
      throw invalidValue(column, rowIndex, value);
    default:
      throw invalidValue(column, rowIndex, value);
  }
}

export function normalizeReport(report) {
  if (!report || typeof report !== "object") {
    throw new ExportError("invalid_report", "A report must be an object");
  }
  if (!Array.isArray(report.columns) || report.columns.length === 0) {
    throw new ExportError("invalid_report", "A report needs at least one column");
  }
  const columns = report.columns.map(normalizeColumn);
  const seen = new Set();
  for (const column of columns) {
    if (seen.has(column.key)) throw new ExportError("invalid_column", `Duplicate column key ${column.key}`);
    seen.add(column.key);
  }
  const sourceRows = report.rows ?? [];
  if (!Array.isArray(sourceRows)) throw new ExportError("invalid_report", "Report rows must be an array");
  const rows = sourceRows.map((row, rowIndex) =>
    Object.freeze(columns.map((column) => normalizeValue(row?.[column.key], column, rowIndex)))
  );
  const title = typeof report.title === "string" && report.title.trim() !== "" ? report.title.trim() : "report";
  return Object.freeze({ title, columns: Object.freeze(columns), rows: Object.freeze(rows) });
}
