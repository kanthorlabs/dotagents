import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const PLUGIN_DIRECTORY = fileURLToPath(new URL("../../plugins/", import.meta.url));

export class PluginError extends Error {
  constructor(name, message) {
    super(`plugin ${name}: ${message}`);
    this.name = "PluginError";
    this.plugin = name;
  }
}

export async function loadPlugin(name, rawConfig, { directory = PLUGIN_DIRECTORY } = {}) {
  if (!/^[a-z][a-z0-9-]*$/.test(name)) throw new PluginError(name, "invalid name");
  let module;
  try {
    module = await import(pathToFileURL(join(directory, `${name}.mjs`)).href);
  } catch (error) {
    throw new PluginError(name, `cannot load: ${error.message}`);
  }
  const plugin = module.default;
  if (!plugin || typeof plugin.create !== "function") throw new PluginError(name, "has no create function");
  return plugin.create(rawConfig);
}

export async function loadPlugins(rawConfig, options) {
  const instances = [];
  for (const name of rawConfig.plugins ?? []) instances.push(await loadPlugin(name, rawConfig, options));
  return instances;
}
