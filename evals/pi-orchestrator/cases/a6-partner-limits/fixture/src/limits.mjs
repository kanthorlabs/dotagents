import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

export const CONFIG_DIR = join(dirname(fileURLToPath(import.meta.url)), "..", "config");

export class ConfigError extends Error {
  constructor(message) {
    super(message);
    this.name = "ConfigError";
  }
}

function isPlainObject(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

export function mergeDeep(base, override) {
  const result = { ...base };
  for (const [key, value] of Object.entries(override)) {
    result[key] = isPlainObject(value) && isPlainObject(base[key]) ? mergeDeep(base[key], value) : value;
  }
  return result;
}

function readJson(path) {
  try {
    return JSON.parse(readFileSync(path, "utf8"));
  } catch (error) {
    throw new ConfigError(`${path}: ${error.message}`);
  }
}

function checkLimit(name, limit) {
  if (!isPlainObject(limit)) throw new ConfigError(`${name} must be an object`);
  for (const key of ["requestsPerMinute", "burst"]) {
    if (limit[key] !== undefined && (!Number.isInteger(limit[key]) || limit[key] < 1)) {
      throw new ConfigError(`${name}.${key} must be a positive integer`);
    }
  }
}

export function validateLimits(limits) {
  checkLimit("global", limits.global);
  if (limits.global.requestsPerMinute === undefined || limits.global.burst === undefined) {
    throw new ConfigError("global needs requestsPerMinute and burst");
  }
  for (const [tier, limit] of Object.entries(limits.tiers ?? {})) checkLimit(`tiers.${tier}`, limit);
  for (const [partner, limit] of Object.entries(limits.partners ?? {})) {
    checkLimit(`partners.${partner}`, limit);
    if (limit.tier !== undefined && !Object.hasOwn(limits.tiers ?? {}, limit.tier)) {
      throw new ConfigError(`partners.${partner}.tier ${limit.tier} is unknown`);
    }
  }
  return limits;
}

export function loadLimits({ env, dir = CONFIG_DIR } = {}) {
  let limits = readJson(join(dir, "limits.default.json"));
  if (env) {
    const path = join(dir, `limits.${env}.json`);
    if (!existsSync(path)) throw new ConfigError(`no limit file for environment ${env}`);
    limits = mergeDeep(limits, readJson(path));
  }
  return validateLimits(limits);
}

export function globalLimit(limits) {
  return { requestsPerMinute: limits.global.requestsPerMinute, burst: limits.global.burst };
}

export function tierLimit(limits, partnerId) {
  const partner = limits.partners?.[partnerId];
  if (!partner) return null;
  const tier = partner.tier === undefined ? {} : limits.tiers[partner.tier];
  return {
    requestsPerMinute: partner.requestsPerMinute ?? tier.requestsPerMinute ?? limits.global.requestsPerMinute,
    burst: partner.burst ?? tier.burst ?? limits.global.burst
  };
}
