import { requireRole } from "./auth/context.mjs";

export const STATUSES = Object.freeze(["open", "in_progress", "done"]);
const EDITABLE = new Set(["title", "assignee", "dueDate", "tags", "status"]);

export class NotFoundError extends Error {
  constructor(id) {
    super(`task ${id} not found`);
    this.name = "NotFoundError";
    this.id = id;
  }
}

function checkTitle(title) {
  if (typeof title !== "string" || title.trim() === "") throw new TypeError("title must be a non-empty string");
  return title.trim();
}

function checkStatus(status) {
  if (!STATUSES.includes(status)) throw new TypeError(`unknown status: ${status}`);
  return status;
}

export function createTaskRepo({ clock }) {
  const partitions = new Map();
  const listeners = new Map();
  let sequence = 0;

  function partition(tenantId) {
    if (!partitions.has(tenantId)) partitions.set(tenantId, new Map());
    return partitions.get(tenantId);
  }

  const now = () => new Date(clock()).toISOString();

  function emit(type, task) {
    for (const listener of listeners.get(type) ?? []) listener(task);
  }

  function on(type, listener) {
    if (!listeners.has(type)) listeners.set(type, new Set());
    listeners.get(type).add(listener);
    return () => listeners.get(type).delete(listener);
  }

  function create(ctx, { title, assignee = ctx.userId, dueDate = null, tags = [] }) {
    requireRole(ctx, "member");
    sequence += 1;
    const createdAt = now();
    const task = Object.freeze({
      id: `T-${String(sequence).padStart(4, "0")}`,
      tenantId: ctx.tenantId,
      title: checkTitle(title),
      assignee,
      status: "open",
      tags: Object.freeze([...tags]),
      dueDate,
      createdAt,
      updatedAt: createdAt,
      completedAt: null
    });
    partition(ctx.tenantId).set(task.id, task);
    emit("task.created", task);
    return task;
  }

  function get(ctx, id) {
    const task = partition(ctx.tenantId).get(id);
    if (!task) throw new NotFoundError(id);
    return task;
  }

  function list(ctx, { status, assignee, tag } = {}) {
    return [...partition(ctx.tenantId).values()]
      .filter((task) => status === undefined || task.status === status)
      .filter((task) => assignee === undefined || task.assignee === assignee)
      .filter((task) => tag === undefined || task.tags.includes(tag))
      .sort((a, b) => a.id.localeCompare(b.id));
  }

  function update(ctx, id, patch) {
    requireRole(ctx, "member");
    const current = get(ctx, id);
    for (const field of Object.keys(patch)) {
      if (!EDITABLE.has(field)) throw new TypeError(`field ${field} is not editable`);
    }
    const next = { ...current, ...patch, updatedAt: now() };
    if ("title" in patch) next.title = checkTitle(patch.title);
    if ("tags" in patch) next.tags = Object.freeze([...patch.tags]);
    if ("status" in patch) {
      checkStatus(patch.status);
      next.completedAt = patch.status === "done" ? (current.completedAt ?? next.updatedAt) : null;
    }
    const task = Object.freeze(next);
    partition(ctx.tenantId).set(id, task);
    emit("task.updated", task);
    return task;
  }

  function complete(ctx, id) {
    return update(ctx, id, { status: "done" });
  }

  function remove(ctx, id) {
    requireRole(ctx, "admin");
    const task = get(ctx, id);
    partition(ctx.tenantId).delete(id);
    emit("task.deleted", task);
    return task;
  }

  function counts(ctx) {
    const result = Object.fromEntries(STATUSES.map((status) => [status, 0]));
    for (const task of partition(ctx.tenantId).values()) result[task.status] += 1;
    return result;
  }

  return { on, create, get, list, update, complete, remove, counts };
}
