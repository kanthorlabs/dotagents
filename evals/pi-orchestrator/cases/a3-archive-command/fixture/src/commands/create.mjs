import { diffFields } from "../audit.mjs";
import { CommandError, ErrorCode } from "../errors.mjs";
import { t } from "../validate.mjs";

export const createSchema = {
  name: t.string({ min: 3, max: 60 }),
  owner: t.optional(t.user())
};

export function createProject(ctx, input) {
  if (ctx.store.findByName(input.name)) {
    throw new CommandError(ErrorCode.NAME_TAKEN, `a project named ${input.name} exists`, { name: input.name });
  }
  const at = ctx.clock();
  const project = ctx.store.insert({
    id: ctx.store.nextId(),
    name: input.name,
    owner: input.owner ?? ctx.user,
    status: "active",
    createdAt: at,
    updatedAt: at
  });
  ctx.audit.append({
    action: "project.created",
    projectId: project.id,
    actor: ctx.user,
    at,
    changes: diffFields(null, project, ["name", "owner", "status"])
  });
  return project;
}
