import csv from "./csv.mjs";
import json from "./json.mjs";
import markdown from "./markdown.mjs";
import { registerFormat } from "./registry.mjs";

export const BUILT_IN_FORMATS = Object.freeze([csv, json, markdown]);

for (const definition of BUILT_IN_FORMATS) registerFormat(definition);

await import("./tsv/definition.mjs");
