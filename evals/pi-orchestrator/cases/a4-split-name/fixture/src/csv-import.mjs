import { ConflictError } from "./directory.mjs";
import { ValidationError } from "./user.mjs";

const REQUIRED_COLUMNS = Object.freeze(["id", "name", "email"]);
const KNOWN_COLUMNS = Object.freeze(["id", "name", "email", "team"]);

export class ImportError extends Error {
  constructor(message) {
    super(message);
    this.name = "ImportError";
  }
}

export function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = "";
  let quoted = false;
  for (let index = 0; index < text.length; index += 1) {
    const char = text[index];
    if (quoted) {
      if (char === '"' && text[index + 1] === '"') {
        field += '"';
        index += 1;
      } else if (char === '"') {
        quoted = false;
      } else {
        field += char;
      }
    } else if (char === '"' && field === "") {
      quoted = true;
    } else if (char === ",") {
      row.push(field);
      field = "";
    } else if (char === "\n" || char === "\r") {
      if (char === "\r" && text[index + 1] === "\n") index += 1;
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
    } else {
      field += char;
    }
  }
  if (quoted) throw new ImportError("unterminated quoted field");
  if (field !== "" || row.length > 0) {
    row.push(field);
    rows.push(row);
  }
  return rows.filter((cells) => cells.some((cell) => cell.trim() !== ""));
}

function readHeader(cells) {
  const header = cells.map((cell) => cell.trim());
  for (const column of header) {
    if (!KNOWN_COLUMNS.includes(column)) throw new ImportError(`unknown column ${column}`);
  }
  for (const column of REQUIRED_COLUMNS) {
    if (!header.includes(column)) throw new ImportError(`missing column ${column}`);
  }
  return header;
}

export function importUsers(directory, text) {
  const [headerCells, ...rows] = parseCsv(text);
  if (!headerCells) throw new ImportError("empty file");
  const header = readHeader(headerCells);
  const errors = [];
  let imported = 0;
  rows.forEach((cells, index) => {
    const record = Object.fromEntries(header.map((column, position) => [column, (cells[position] ?? "").trim()]));
    if (record.team === "") delete record.team;
    try {
      directory.add(record);
      imported += 1;
    } catch (error) {
      if (!(error instanceof ValidationError) && !(error instanceof ConflictError)) throw error;
      errors.push({ row: index + 2, field: error.field });
    }
  });
  return { imported, errors };
}
