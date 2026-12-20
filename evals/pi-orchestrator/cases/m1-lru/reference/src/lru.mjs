export class LRUCache {
  #map = new Map();
  constructor(capacity, { onEvict } = {}) {
    if (!Number.isInteger(capacity) || capacity < 1) throw new RangeError("capacity");
    this.capacity = capacity;
    this.onEvict = onEvict;
  }
  get(key) {
    if (!this.#map.has(key)) return undefined;
    const value = this.#map.get(key);
    this.#map.delete(key);
    this.#map.set(key, value);
    return value;
  }
  set(key, value) {
    const existed = this.#map.delete(key);
    this.#map.set(key, value);
    if (!existed && this.#map.size > this.capacity) {
      const [oldKey, oldValue] = this.#map.entries().next().value;
      this.#map.delete(oldKey);
      this.onEvict?.(oldKey, oldValue);
    }
    return this;
  }
  peek(key) { return this.#map.get(key); }
  has(key) { return this.#map.has(key); }
  delete(key) { return this.#map.delete(key); }
  get size() { return this.#map.size; }
  keys() { return [...this.#map.keys()].reverse(); }
}
