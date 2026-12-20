import { DEFAULTS } from "./defaults.mjs";

const PHASES = [0, 1, 2, 3, 4];

function isPlainObject(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function merge(base, overrides) {
  const result = {};
  for (const key of new Set([...Object.keys(base), ...Object.keys(overrides)])) {
    const left = base[key];
    const right = overrides[key];
    if (isPlainObject(left) && isPlainObject(right)) result[key] = merge(left, right);
    else if (right !== undefined) result[key] = isPlainObject(right) ? merge({}, right) : right;
    else result[key] = isPlainObject(left) ? merge(left, {}) : left;
  }
  return result;
}

export function loadConfig(overrides = {}) {
  const config = merge(DEFAULTS, overrides);
  for (const [name, value] of Object.entries(config)) {
    if (!name.endsWith("Move")) continue;
    if (!PHASES.includes(value.phase)) throw new RangeError(`${name}.phase must be an integer from 0 to 4`);
  }
  if (!Number.isInteger(config.push.batchSize) || config.push.batchSize < 1) {
    throw new RangeError("push.batchSize must be an integer of at least 1");
  }
  return config;
}
