import { CommandError, ErrorCode } from "../errors.mjs";
import { t } from "../validate.mjs";

export const showSchema = {
  id: t.projectId()
};

export const listSchema = {
  owner: t.optional(t.user())
};

export const historySchema = {
  id: t.projectId(),
  limit: t.optional((value, field) => {
    if (!Number.isInteger(value) || value < 1 || value > 100) {
      throw new CommandError(ErrorCode.INVALID_INPUT, `${field} must be an integer from 1 to 100`, { field });
    }
    return value;
  })
};

export function showProject(ctx, input) {
  const project = ctx.store.get(input.id);
  if (!project) throw new CommandError(ErrorCode.NOT_FOUND, `project ${input.id} not found`, { id: input.id });
  return project;
}

export function projectHistory(ctx, input) {
  const entries = ctx.audit.forProject(input.id);
  if (entries.length === 0 && !ctx.store.get(input.id)) {
    throw new CommandError(ErrorCode.NOT_FOUND, `project ${input.id} not found`, { id: input.id });
  }
  return input.limit === undefined ? entries : entries.slice(-input.limit);
}

export function listProjects(ctx, input) {
  return ctx.store.list().filter((project) => input.owner === undefined || project.owner === input.owner);
}
