import { ExportError } from "../errors.mjs";

const REQUIRED_FIELDS = ["id", "extension", "contentType", "render"];
const definitions = new Map();
const aliases = new Map();

function claimName(name) {
  if (definitions.has(name) || aliases.has(name)) {
    throw new ExportError("duplicate_format", `Format name ${name} is already registered`);
  }
}

export function registerFormat(definition) {
  for (const field of REQUIRED_FIELDS) {
    if (!definition?.[field]) throw new ExportError("invalid_format", `Format definition needs ${field}`);
  }
  if (typeof definition.render !== "function") {
    throw new ExportError("invalid_format", `Format ${definition.id} needs a render function`);
  }
  const id = definition.id.toLowerCase();
  const names = (definition.aliases ?? []).map((alias) => alias.toLowerCase());
  claimName(id);
  names.forEach(claimName);
  const frozen = Object.freeze({ ...definition, id, aliases: Object.freeze(names) });
  definitions.set(id, frozen);
  for (const alias of names) aliases.set(alias, id);
  return frozen;
}

export function findFormat(name) {
  if (typeof name !== "string") return undefined;
  const key = name.trim().toLowerCase();
  return definitions.get(key) ?? definitions.get(aliases.get(key));
}

export function listFormats() {
  return [...definitions.keys()].sort();
}
