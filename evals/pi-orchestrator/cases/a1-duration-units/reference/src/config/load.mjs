import { validateConfig } from "./validate.mjs";

export const DEFAULTS = Object.freeze({
  service: { environment: "dev" },
  http: { timeoutMs: 10000, keepAlive: true },
  retry: { attempts: 3, backoffMs: 1000, maxBackoffMs: 30000 },
  health: { path: "/healthz", intervalMs: 30000, timeoutMs: 5000 },
  plugins: [],
  requestBudget: { ratio: 0.8 }
});

export class ConfigError extends Error {
  constructor(errors) {
    super(`invalid config: ${errors.map((error) => `${error.path} ${error.message}`).join("; ")}`);
    this.name = "ConfigError";
    this.errors = errors;
  }
}

const LEGACY_DURATIONS = Object.freeze([
  ["http", "timeout"],
  ["retry", "backoff"],
  ["retry", "maxBackoff"],
  ["health", "interval"],
  ["health", "timeout"]
]);

function normalizeDurations(raw) {
  const result = structuredClone(raw);
  for (const [section, key] of LEGACY_DURATIONS) {
    const values = result[section];
    if (!values || !(key in values)) continue;
    if (!(`${key}Ms` in values)) values[`${key}Ms`] = Math.round(values[key] * 1000);
    delete values[key];
  }
  return result;
}

function merge(defaults, overrides) {
  if (Array.isArray(defaults) || typeof defaults !== "object" || defaults === null) return overrides ?? defaults;
  const result = { ...defaults };
  for (const [key, value] of Object.entries(overrides ?? {})) {
    result[key] = key in defaults ? merge(defaults[key], value) : value;
  }
  return result;
}

function deepFreeze(value) {
  if (value && typeof value === "object") {
    Object.values(value).forEach(deepFreeze);
    Object.freeze(value);
  }
  return value;
}

export function loadConfig(raw) {
  const { ok, errors } = validateConfig(raw);
  if (!ok) throw new ConfigError(errors);
  return deepFreeze(merge(structuredClone(DEFAULTS), normalizeDurations(raw)));
}
