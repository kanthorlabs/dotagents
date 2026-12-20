import { DURATION_KEYS } from "./durations.mjs";

const kinds = {
  string: (value) => (typeof value === "string" && value !== "" ? null : "must be a non-empty string"),
  boolean: (value) => (typeof value === "boolean" ? null : "must be a boolean"),
  url: (value) => (typeof value === "string" && /^https?:\/\/[^\s/]+/.test(value) ? null : "must be an http or https URL"),
  path: (value) => (typeof value === "string" && value.startsWith("/") ? null : "must start with /"),
  count: (value) => (Number.isInteger(value) && value >= 1 && value <= 10 ? null : "must be an integer from 1 to 10"),
  seconds: (value) => (typeof value === "number" && Number.isFinite(value) && value > 0 ? null : "must be a positive number of seconds"),
  ratio: (value) => (typeof value === "number" && value > 0 && value <= 1 ? null : "must be a number above 0 and at most 1"),
  environment: (value) => (["dev", "staging", "prod"].includes(value) ? null : "must be dev, staging, or prod"),
  pluginNames: (value) =>
    Array.isArray(value) && value.every((name) => typeof name === "string" && /^[a-z][a-z0-9-]*$/.test(name))
      ? null
      : "must be a list of plugin names"
};

const BASE_SCHEMA = {
  service: { name: kinds.string, environment: kinds.environment },
  http: { baseUrl: kinds.url, timeout: kinds.seconds, keepAlive: kinds.boolean },
  retry: { attempts: kinds.count, backoff: kinds.seconds, maxBackoff: kinds.seconds },
  health: { path: kinds.path, interval: kinds.seconds, timeout: kinds.seconds },
  plugins: kinds.pluginNames,
  requestBudget: { ratio: kinds.ratio }
};

function positiveIntegerMs(value) {
  return Number.isInteger(value) && value > 0 ? null : "must be a positive integer of milliseconds";
}

export const SCHEMA = Object.freeze(
  Object.fromEntries(
    Object.entries(BASE_SCHEMA).map(([section, rules]) => {
      const names = DURATION_KEYS[section] ?? [];
      return [section, names.length ? { ...rules, ...Object.fromEntries(names.map((name) => [`${name}Ms`, positiveIntegerMs])) } : rules];
    })
  )
);

function isPlainObject(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function checkSection(path, rules, value, errors) {
  if (typeof rules === "function") {
    const message = rules(value);
    if (message) errors.push({ path, message });
    return;
  }
  if (!isPlainObject(value)) {
    errors.push({ path, message: "must be an object" });
    return;
  }
  for (const [key, child] of Object.entries(value)) {
    const childPath = path ? `${path}.${key}` : key;
    if (!(key in rules)) errors.push({ path: childPath, message: "unknown key" });
    else checkSection(childPath, rules[key], child, errors);
  }
}

export function validateConfig(raw) {
  const errors = [];
  checkSection("", SCHEMA, raw, errors);
  if (isPlainObject(raw) && !isPlainObject(raw.service)) errors.push({ path: "service", message: "is required" });
  else if (isPlainObject(raw?.service) && raw.service.name === undefined) errors.push({ path: "service.name", message: "is required" });
  if (isPlainObject(raw) && !isPlainObject(raw.http)) errors.push({ path: "http", message: "is required" });
  else if (isPlainObject(raw?.http) && raw.http.baseUrl === undefined) errors.push({ path: "http.baseUrl", message: "is required" });
  return { ok: errors.length === 0, errors };
}
