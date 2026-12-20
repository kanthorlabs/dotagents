import { EventEmitter } from "node:events";
import { createUser, idNumber, updateUser } from "./user.mjs";

export class NotFoundError extends Error {
  constructor(id) {
    super(`user ${id} not found`);
    this.name = "NotFoundError";
  }
}

export class ConflictError extends Error {
  constructor(field, message) {
    super(message);
    this.name = "ConflictError";
    this.field = field;
  }
}

export class Directory extends EventEmitter {
  #users = new Map();

  #checkEmail(email, exceptId) {
    for (const user of this.#users.values()) {
      if (user.email === email && user.id !== exceptId) throw new ConflictError("email", `email ${email} is in use`);
    }
  }

  add(input) {
    const user = createUser(input);
    if (this.#users.has(user.id)) throw new ConflictError("id", `user ${user.id} exists`);
    this.#checkEmail(user.email);
    this.#users.set(user.id, user);
    this.emit("added", user);
    return user;
  }

  get(id) {
    return this.#users.get(id) ?? null;
  }

  require(id) {
    const user = this.get(id);
    if (!user) throw new NotFoundError(id);
    return user;
  }

  update(id, changes) {
    const previous = this.require(id);
    const user = updateUser(previous, changes);
    this.#checkEmail(user.email, id);
    this.#users.set(id, user);
    this.emit("updated", user, previous);
    return user;
  }

  remove(id) {
    const user = this.require(id);
    this.#users.delete(id);
    this.emit("removed", user);
    return user;
  }

  list() {
    return [...this.#users.values()].sort((left, right) => idNumber(left.id) - idNumber(right.id));
  }

  get size() {
    return this.#users.size;
  }
}
