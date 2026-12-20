export class ProjectStore {
  #projects = new Map();
  #sequence = 0;

  nextId() {
    this.#sequence += 1;
    return `prj_${String(this.#sequence).padStart(3, "0")}`;
  }

  insert(project) {
    const record = Object.freeze({ ...project });
    this.#projects.set(record.id, record);
    return record;
  }

  get(id) {
    return this.#projects.get(id) ?? null;
  }

  update(id, patch) {
    const current = this.#projects.get(id);
    if (!current) return null;
    const record = Object.freeze({ ...current, ...patch, id });
    this.#projects.set(id, record);
    return record;
  }

  delete(id) {
    return this.#projects.delete(id);
  }

  findByName(name) {
    const wanted = name.toLowerCase();
    for (const project of this.#projects.values()) {
      if (project.name.toLowerCase() === wanted) return project;
    }
    return null;
  }

  list() {
    return [...this.#projects.values()].sort((a, b) => a.id.localeCompare(b.id));
  }
}
