import { AuditLog } from "../audit.mjs";
import { CommandError, ErrorCode } from "../errors.mjs";
import { ProjectStore } from "../store.mjs";
import { validate } from "../validate.mjs";
import { createProject, createSchema } from "./create.mjs";
import { deleteProject, deleteSchema } from "./delete.mjs";
import { historySchema, listProjects, listSchema, projectHistory, showProject, showSchema } from "./read.mjs";
import { renameProject, renameSchema } from "./rename.mjs";
import { statusCommand, statusSchema } from "./status.mjs";

const registry = new Map();

export function defineCommand({ name, summary, mutating = false, schema, handler }) {
  if (!/^[a-z][a-z-]*$/.test(name)) throw new TypeError(`invalid command name: ${name}`);
  if (registry.has(name)) throw new TypeError(`command ${name} is already defined`);
  if (!schema || typeof handler !== "function") throw new TypeError(`command ${name} needs a schema and a handler`);
  const command = Object.freeze({ name, summary, mutating, parse: validate(schema), handler });
  registry.set(name, command);
  return command;
}

defineCommand({ name: "create", summary: "Create a project", mutating: true, schema: createSchema, handler: createProject });
defineCommand({ name: "rename", summary: "Rename a project", mutating: true, schema: renameSchema, handler: renameProject });
defineCommand({ name: "delete", summary: "Delete a project", mutating: true, schema: deleteSchema, handler: deleteProject });
defineCommand({
  name: "archive",
  summary: "Archive a project",
  mutating: true,
  schema: statusSchema,
  handler: statusCommand("archived", "project.archived")
});
defineCommand({ name: "show", summary: "Show one project", schema: showSchema, handler: showProject });
defineCommand({ name: "list", summary: "List projects", schema: listSchema, handler: listProjects });
defineCommand({ name: "history", summary: "Show the audit history of a project", schema: historySchema, handler: projectHistory });

export function listCommands() {
  return [...registry.values()]
    .map(({ name, summary, mutating }) => ({ name, summary, mutating }))
    .sort((a, b) => a.name.localeCompare(b.name));
}

export function createContext({ user, clock, store = new ProjectStore(), audit = new AuditLog() }) {
  if (typeof user !== "string" || user === "") throw new TypeError("user must be a non-empty string");
  if (typeof clock !== "function") throw new TypeError("clock must be a function");
  return Object.freeze({ user, clock, store, audit });
}

export function execute(ctx, name, input = {}) {
  const command = registry.get(name);
  if (!command) throw new CommandError(ErrorCode.UNKNOWN_COMMAND, `unknown command: ${name}`, { name });
  return command.handler(ctx, command.parse(input));
}
