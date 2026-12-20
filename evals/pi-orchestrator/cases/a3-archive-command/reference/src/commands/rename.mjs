import { diffFields } from "../audit.mjs";
import { CommandError, ErrorCode } from "../errors.mjs";
import { t } from "../validate.mjs";

export const renameSchema = {
  id: t.projectId(),
  name: t.string({ min: 3, max: 60 })
};

export function renameProject(ctx, input) {
  const project = ctx.store.get(input.id);
  if (!project) throw new CommandError(ErrorCode.NOT_FOUND, `project ${input.id} not found`, { id: input.id });
  if (project.status === "archived") {
    throw new CommandError(ErrorCode.ARCHIVED, `project ${project.id} is archived`, { id: project.id });
  }
  if (project.name === input.name) return project;
  const clash = ctx.store.findByName(input.name);
  if (clash && clash.id !== project.id) {
    throw new CommandError(ErrorCode.NAME_TAKEN, `a project named ${input.name} exists`, { name: input.name });
  }
  const at = ctx.clock();
  const renamed = ctx.store.update(project.id, { name: input.name, updatedAt: at });
  ctx.audit.append({
    action: "project.renamed",
    projectId: project.id,
    actor: ctx.user,
    at,
    changes: diffFields(project, renamed, ["name"])
  });
  return renamed;
}
