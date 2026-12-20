import { toMillisecondView } from "../config/durations.mjs";
import { loadConfig } from "../config/load.mjs";

function flatten(value, prefix, lines) {
  if (value !== null && typeof value === "object" && !Array.isArray(value)) {
    for (const [key, child] of Object.entries(value)) flatten(child, prefix ? `${prefix}.${key}` : key, lines);
    return lines;
  }
  lines.push([prefix, Array.isArray(value) ? value.join(",") : String(value)]);
  return lines;
}

export function printConfig(config) {
  return flatten(toMillisecondView(config), "", [])
    .sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))
    .map(([path, value]) => `${path} = ${value}`)
    .join("\n");
}

export function printConfigFile(text) {
  return printConfig(loadConfig(JSON.parse(text)));
}
