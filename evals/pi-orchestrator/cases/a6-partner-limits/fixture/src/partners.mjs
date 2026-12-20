import { createHash } from "node:crypto";

export class PartnerRegistry {
  #byKeyHash = new Map();
  #partners = new Map();

  static hashKey(apiKey) {
    return createHash("sha256").update(apiKey).digest("hex");
  }

  register({ id, name, keys }) {
    if (!/^[a-z][a-z0-9-]{1,31}$/.test(id ?? "")) throw new TypeError(`invalid partner id ${id}`);
    if (!Array.isArray(keys) || keys.length === 0) throw new TypeError(`partner ${id} needs at least one key`);
    this.#partners.set(id, { id, name: name ?? id });
    for (const key of keys) {
      const hash = PartnerRegistry.hashKey(key);
      const owner = this.#byKeyHash.get(hash);
      if (owner && owner !== id) throw new TypeError(`key of ${id} belongs to ${owner}`);
      this.#byKeyHash.set(hash, id);
    }
    return this;
  }

  identify(apiKey) {
    if (typeof apiKey !== "string" || apiKey === "") return null;
    const id = this.#byKeyHash.get(PartnerRegistry.hashKey(apiKey));
    return id ? this.#partners.get(id) : null;
  }

  list() {
    return [...this.#partners.values()];
  }
}
