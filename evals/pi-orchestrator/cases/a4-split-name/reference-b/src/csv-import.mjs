import { ConflictError } from "./directory.mjs";
import { withSplitName } from "./names.mjs";
import { ValidationError } from "./user.mjs";

const COMMON_COLUMNS = Object.freeze(["id", "email", "team"]);
const OLD_NAME_COLUMNS = Object.freeze(["name"]);
const NEW_NAME_COLUMNS = Object.freeze(["givenName", "familyName"]);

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
  const usesOld = header.some((column) => OLD_NAME_COLUMNS.includes(column));
  const usesNew = header.some((column) => NEW_NAME_COLUMNS.includes(column));
  if (usesOld && usesNew) throw new ImportError("header mixes name styles");
  const known = [...COMMON_COLUMNS, ...(usesOld ? OLD_NAME_COLUMNS : NEW_NAME_COLUMNS)];
  for (const column of header) {
    if (!known.includes(column)) throw new ImportError(`unknown column ${column}`);
  }
  for (const column of ["id", "email", usesOld ? "name" : "givenName"]) {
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
      directory.add(withSplitName(record));
      imported += 1;
    } catch (error) {
      if (!(error instanceof ValidationError) && !(error instanceof ConflictError)) throw error;
      errors.push({ row: index + 2, field: error.field });
    }
  });
  return { imported, errors };
}
