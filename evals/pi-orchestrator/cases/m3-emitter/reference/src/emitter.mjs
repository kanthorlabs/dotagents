export class Emitter {
  #listeners = new Map();

  #list(event) {
    if (!this.#listeners.has(event)) this.#listeners.set(event, []);
    return this.#listeners.get(event);
  }

  on(event, listener) {
    const entry = { listener, active: true };
    this.#list(event).push(entry);
    return () => this.#remove(event, entry);
  }

  once(event, listener) {
    const entry = { listener, active: true, once: true };
    this.#list(event).push(entry);
    return () => this.#remove(event, entry);
  }

  #remove(event, entry) {
    entry.active = false;
    const list = this.#list(event);
    const index = list.indexOf(entry);
    if (index !== -1) list.splice(index, 1);
  }

  off(event, listener) {
    for (const entry of [...this.#list(event)]) {
      if (entry.listener === listener) this.#remove(event, entry);
    }
  }

  emit(event, ...args) {
    const snapshot = [...this.#list(event)];
    const errors = [];
    let ran = false;
    for (const entry of snapshot) {
      if (!entry.active) continue;
      if (entry.once) this.#remove(event, entry);
      ran = true;
      try { entry.listener(...args); } catch (error) { errors.push(error); }
    }
    if (errors.length === 1) throw errors[0];
    if (errors.length > 1) throw new AggregateError(errors, "listener errors");
    return ran;
  }

  listenerCount(event) {
    return this.#list(event).length;
  }
}
