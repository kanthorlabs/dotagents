import { diffFields } from "../audit.mjs";
import { CommandError, ErrorCode } from "../errors.mjs";
import { t } from "../validate.mjs";

const READ_ONLY_STATUSES = new Set(["archived"]);

export const statusSchema = {
  id: t.projectId()
};

export function ensureEditable(project) {
  if (READ_ONLY_STATUSES.has(project.status)) {
    throw new CommandError(ErrorCode.READ_ONLY, `project ${project.id} is ${project.status}`, { id: project.id, status: project.status });
  }
}

export function statusCommand(status, action) {
  return (ctx, input) => {
    const project = ctx.store.get(input.id);
    if (!project) throw new CommandError(ErrorCode.NOT_FOUND, `project ${input.id} not found`, { id: input.id });
    if (project.status === status) return project;
    const at = ctx.clock();
    const changed = ctx.store.update(project.id, { status, updatedAt: at });
    ctx.audit.append({ action, projectId: project.id, actor: ctx.user, at, changes: diffFields(project, changed, ["status"]) });
    return changed;
  };
}
