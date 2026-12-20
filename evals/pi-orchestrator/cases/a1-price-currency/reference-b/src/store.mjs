import { identityOf } from "./identity.mjs";
import { comparePrices, createPrice } from "./price.mjs";

export class PriceStore {
  #prices = new Map();
  #listeners = new Set();

  put(input) {
    const price = createPrice(input);
    const key = identityOf(price);
    const previous = this.#prices.get(key) ?? null;
    this.#prices.set(key, price);
    this.#emit({ type: previous ? "updated" : "added", price, previous });
    return price;
  }

  putAll(inputs) {
    return inputs.map((input) => this.put(input));
  }

  get(query) {
    return this.#prices.get(identityOf(query)) ?? null;
  }

  has(query) {
    return this.get(query) !== null;
  }

  remove(query) {
    const key = identityOf(query);
    const price = this.#prices.get(key);
    if (!price) return false;
    this.#prices.delete(key);
    this.#emit({ type: "removed", price, previous: price });
    return true;
  }

  list({ sku, region } = {}) {
    return [...this.#prices.values()]
      .filter((price) => (sku === undefined || price.sku === sku) && (region === undefined || price.region === region))
      .sort(comparePrices);
  }

  get size() {
    return this.#prices.size;
  }

  onChange(listener) {
    this.#listeners.add(listener);
    return () => this.#listeners.delete(listener);
  }

  #emit(event) {
    for (const listener of this.#listeners) listener(event);
  }
}
