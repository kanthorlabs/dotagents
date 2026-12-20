import "./formats/index.mjs";
import { ExportError } from "./errors.mjs";
import { findFormat, listFormats } from "./formats/registry.mjs";
import { normalizeReport } from "./report/normalize.mjs";

export { ExportError };

export function exportReport(report, format) {
  const definition = findFormat(format);
  if (!definition) {
    throw new ExportError(
      "unsupported_format",
      `Unsupported export format "${format}". Supported formats: ${listFormats().join(", ")}`
    );
  }
  const table = normalizeReport(report);
  return Object.freeze({
    fileName: `${fileStem(table.title)}.${definition.extension}`,
    contentType: definition.contentType,
    body: definition.render(table)
  });
}

export function supportedFormats() {
  return listFormats();
}

function fileStem(title) {
  const stem = title
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return stem || "report";
}
