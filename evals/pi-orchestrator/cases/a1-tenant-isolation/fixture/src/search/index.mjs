function tokenize(text) {
  return text.toLowerCase().split(/[^a-z0-9]+/).filter((token) => token.length > 1);
}

export class SearchIndex {
  #documents = new Map();
  #postings = new Map();

  add(document) {
    this.remove(document.id);
    this.#documents.set(document.id, Object.freeze({ ...document }));
    for (const token of new Set([...tokenize(document.title), ...document.tags.map((tag) => tag.toLowerCase())])) {
      if (!this.#postings.has(token)) this.#postings.set(token, new Set());
      this.#postings.get(token).add(document.id);
    }
  }

  remove(id) {
    if (!this.#documents.has(id)) return;
    this.#documents.delete(id);
    for (const ids of this.#postings.values()) ids.delete(id);
  }

  match(terms) {
    const tokens = terms.flatMap(tokenize);
    if (tokens.length === 0) return [...this.#documents.values()];
    let ids = null;
    for (const token of tokens) {
      const found = this.#postings.get(token) ?? new Set();
      ids = ids === null ? new Set(found) : new Set([...ids].filter((id) => found.has(id)));
    }
    return [...ids].map((id) => this.#documents.get(id));
  }

  get size() {
    return this.#documents.size;
  }
}
