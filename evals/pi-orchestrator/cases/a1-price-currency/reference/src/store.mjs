import { comparePrices, createPrice, DEFAULT_CURRENCY } from "./price.mjs";

function storeKey(sku, region, currency = DEFAULT_CURRENCY) {
  return `${sku}/${region}/${currency}`;
}

export class PriceStore {
  #prices = new Map();
  #listeners = new Set();

  put(input) {
    const price = createPrice(input);
    const key = storeKey(price.sku, price.region, price.currency);
    const previous = this.#prices.get(key) ?? null;
    this.#prices.set(key, price);
    this.#emit({ type: previous ? "updated" : "added", price, previous });
    return price;
  }

  putAll(inputs) {
    return inputs.map((input) => this.put(input));
  }

  get({ sku, region, currency }) {
    return this.#prices.get(storeKey(sku, region, currency)) ?? null;
  }

  has(query) {
    return this.get(query) !== null;
  }

  remove({ sku, region, currency }) {
    const key = storeKey(sku, region, currency);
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
