import { joinName } from "./names.mjs";
import { idNumber } from "./user.mjs";

export function tokenize(text) {
  return text.toLocaleLowerCase("en").split(/[^\p{L}\p{N}]+/u).filter(Boolean);
}

function tokensOf(user) {
  return new Set(tokenize(`${joinName(user)} ${user.email} ${user.team}`));
}

export class SearchIndex {
  #directory;
  #tokens = new Map();

  constructor(directory) {
    this.#directory = directory;
    for (const user of directory.list()) this.#index(user);
    directory.on("added", (user) => this.#index(user));
    directory.on("updated", (user) => this.#index(user));
    directory.on("removed", (user) => this.#tokens.delete(user.id));
  }

  #index(user) {
    this.#tokens.set(user.id, tokensOf(user));
  }

  search(query, { limit = 20 } = {}) {
    const terms = tokenize(String(query ?? ""));
    if (terms.length === 0) return [];
    const ids = [];
    for (const [id, tokens] of this.#tokens) {
      const matches = terms.every((term) => [...tokens].some((token) => token.startsWith(term)));
      if (matches) ids.push(id);
    }
    return ids
      .sort((left, right) => idNumber(left) - idNumber(right))
      .slice(0, limit)
      .map((id) => this.#directory.get(id));
  }
}
