import { readFile } from "node:fs/promises";
import { homedir } from "node:os";
import { join } from "node:path";

export const ROLE_NAMES = ["supervisor", "worker"];
export const EFFORT_LEVELS = ["off", "minimal", "low", "medium", "high", "xhigh", "max"];
export const MAX_ESCALATION_ROUNDS = 5;
export const PROJECT_CONFIG_PATH = join(".pi", "orchestrator.local.json");
export const BUILT_IN_SOURCE = "built-in";

export const BUILT_IN_CONFIG = {
  supervisor: { model: "anthropic/claude-opus-5-5", effort: "high" },
  worker: { model: "anthropic/claude-sonnet-5-5", effort: "medium" },
  escalation: { max_rounds: 2 }
};

const SECTION_KEYS = {
  supervisor: ["model", "effort"],
  worker: ["model", "effort"],
  escalation: ["max_rounds"]
};

export function globalConfigPath(environment = process.env) {
  const agentDir = environment.PI_CODING_AGENT_DIR?.trim() || join(homedir(), ".pi", "agent");
  return join(agentDir, "orchestrator.json");
}

function isObject(value) {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function validateValue(section, key, value, file) {
  const field = `${section}.${key}`;
  if (key === "model") {
    if (typeof value !== "string" || !/^[^/\s]+\/\S+$/.test(value)) {
      throw new Error(`${file}: ${field} must be a "provider/model" string`);
    }
    return value;
  }
  if (key === "effort") {
    if (!EFFORT_LEVELS.includes(value)) {
      throw new Error(`${file}: ${field} must be one of ${EFFORT_LEVELS.join(", ")}`);
    }
    return value;
  }
  if (!Number.isInteger(value) || value < 0 || value > MAX_ESCALATION_ROUNDS) {
    throw new Error(`${file}: ${field} must be an integer from 0 through ${MAX_ESCALATION_ROUNDS}`);
  }
  return value;
}

export function validateConfigLayer(value, file) {
  if (!isObject(value)) throw new Error(`${file}: config must be a JSON object`);
  const layer = {};
  for (const [section, entries] of Object.entries(value)) {
    const allowedKeys = SECTION_KEYS[section];
    if (!allowedKeys) throw new Error(`${file}: unknown section ${section}`);
    if (!isObject(entries)) throw new Error(`${file}: ${section} must be an object`);
    layer[section] = {};
    for (const [key, entry] of Object.entries(entries)) {
      if (!allowedKeys.includes(key)) throw new Error(`${file}: unknown field ${section}.${key}`);
      layer[section][key] = validateValue(section, key, entry, file);
    }
  }
  return layer;
}

async function readLayer(file) {
  let text;
  try {
    text = await readFile(file, "utf8");
  } catch (error) {
    if (error.code === "ENOENT") return undefined;
    throw new Error(`${file}: ${error.message}`);
  }
  let parsed;
  try {
    parsed = JSON.parse(text);
  } catch (error) {
    throw new Error(`${file}: invalid JSON: ${error.message}`);
  }
  return validateConfigLayer(parsed, file);
}

function splitModel(selector) {
  const separator = selector.indexOf("/");
  return { provider: selector.slice(0, separator), model: selector.slice(separator + 1) };
}

export async function loadConfig(cwd, environment = process.env) {
  const layers = [{ file: BUILT_IN_SOURCE, values: BUILT_IN_CONFIG }];
  for (const file of [globalConfigPath(environment), join(cwd, PROJECT_CONFIG_PATH)]) {
    const values = await readLayer(file);
    if (values) layers.push({ file, values });
  }

  const merged = {};
  const sources = {};
  for (const [section, keys] of Object.entries(SECTION_KEYS)) {
    merged[section] = {};
    for (const key of keys) {
      for (const layer of layers) {
        if (layer.values[section]?.[key] === undefined) continue;
        merged[section][key] = layer.values[section][key];
        sources[`${section}.${key}`] = layer.file;
      }
    }
  }

  const roles = {};
  for (const role of ROLE_NAMES) {
    roles[role] = { ...splitModel(merged[role].model), effort: merged[role].effort };
  }
  return {
    roles,
    max_rounds: merged.escalation.max_rounds,
    sources,
    files: layers.map((layer) => layer.file).filter((file) => file !== BUILT_IN_SOURCE)
  };
}
