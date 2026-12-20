import csv from "./csv.mjs";
import json from "./json.mjs";
import markdown from "./markdown.mjs";
import { registerFormat } from "./registry.mjs";
import tsv from "./tsv.mjs";

export const BUILT_IN_FORMATS = Object.freeze([csv, json, markdown, tsv]);

for (const definition of BUILT_IN_FORMATS) registerFormat(definition);
