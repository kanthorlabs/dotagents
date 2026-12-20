import { diffFields } from "../audit.mjs";
import { CommandError, ErrorCode } from "../errors.mjs";
import { t } from "../validate.mjs";

export const archiveSchema = {
  id: t.projectId()
};

export function archiveProject(ctx, input) {
  const project = ctx.store.get(input.id);
  if (!project) throw new CommandError(ErrorCode.NOT_FOUND, `project ${input.id} not found`, { id: input.id });
  if (project.status === "archived") return project;
  const at = ctx.clock();
  const archived = ctx.store.update(project.id, { status: "archived", updatedAt: at });
  ctx.audit.append({
    action: "project.archived",
    projectId: project.id,
    actor: ctx.user,
    at,
    changes: diffFields(project, archived, ["status"])
  });
  return archived;
}
