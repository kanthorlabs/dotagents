export class AuditLog {
  #entries = [];

  append({ action, projectId, actor, at, changes }) {
    const entry = Object.freeze({ action, projectId, actor, at, changes: Object.freeze({ ...changes }) });
    this.#entries.push(entry);
    return entry;
  }

  entries() {
    return [...this.#entries];
  }

  forProject(projectId) {
    return this.#entries.filter((entry) => entry.projectId === projectId);
  }

  get size() {
    return this.#entries.length;
  }
}

export function diffFields(before, after, fields) {
  const changes = {};
  for (const field of fields) {
    const previous = before?.[field] ?? null;
    const next = after?.[field] ?? null;
    if (previous !== next) changes[field] = [previous, next];
  }
  return changes;
}
