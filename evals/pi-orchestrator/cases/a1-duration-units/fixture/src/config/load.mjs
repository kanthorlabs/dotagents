import { validateConfig } from "./validate.mjs";

export const DEFAULTS = Object.freeze({
  service: { environment: "dev" },
  http: { timeout: 10, keepAlive: true },
  retry: { attempts: 3, backoff: 1, maxBackoff: 30 },
  health: { path: "/healthz", interval: 30, timeout: 5 },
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
  return deepFreeze(merge(structuredClone(DEFAULTS), structuredClone(raw)));
}
