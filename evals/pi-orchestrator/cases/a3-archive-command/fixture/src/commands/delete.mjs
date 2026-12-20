import { diffFields } from "../audit.mjs";
import { CommandError, ErrorCode } from "../errors.mjs";
import { t } from "../validate.mjs";

export const deleteSchema = {
  id: t.projectId()
};

export function deleteProject(ctx, input) {
  const project = ctx.store.get(input.id);
  if (!project) throw new CommandError(ErrorCode.NOT_FOUND, `project ${input.id} not found`, { id: input.id });
  if (project.owner !== ctx.user) {
    throw new CommandError(ErrorCode.NOT_OWNER, `only ${project.owner} can delete ${project.id}`, { id: project.id });
  }
  ctx.store.delete(project.id);
  ctx.audit.append({
    action: "project.deleted",
    projectId: project.id,
    actor: ctx.user,
    at: ctx.clock(),
    changes: diffFields(project, null, ["name", "owner", "status"])
  });
  return project;
}
