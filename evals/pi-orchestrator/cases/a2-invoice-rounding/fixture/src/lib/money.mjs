const AMOUNT_PATTERN = /^(\d{1,9})(?:\.(\d{1,2}))?$/;

export class MoneyError extends Error {
  constructor(message) {
    super(message);
    this.name = "MoneyError";
  }
}

export function roundCents(value) {
  return Math.floor(value + 0.5);
}

export function parseCents(text) {
  const match = AMOUNT_PATTERN.exec(String(text).trim());
  if (!match) throw new MoneyError(`Invalid amount: ${text}`);
  const [, whole, fraction = ""] = match;
  return Number(whole) * 100 + Number(fraction.padEnd(2, "0"));
}

export function formatCents(cents) {
  if (!Number.isInteger(cents)) throw new MoneyError(`Not whole cents: ${cents}`);
  const sign = cents < 0 ? "-" : "";
  const absolute = Math.abs(cents);
  const whole = Math.floor(absolute / 100);
  const fraction = String(absolute % 100).padStart(2, "0");
  return `${sign}${whole}.${fraction}`;
}

function assertPercent(rate) {
  if (typeof rate !== "number" || !Number.isFinite(rate)) throw new MoneyError(`Invalid percent: ${rate}`);
  return rate;
}

function assertQuantity(quantity) {
  if (!Number.isInteger(quantity) || quantity < 0) throw new MoneyError(`Invalid quantity: ${quantity}`);
  return quantity;
}

export class Amount {
  #value;

  constructor(cents) {
    if (typeof cents !== "number" || !Number.isFinite(cents)) throw new MoneyError(`Invalid cents: ${cents}`);
    this.#value = roundCents(cents);
  }

  static zero() {
    return new Amount(0);
  }

  static ofCents(cents) {
    return new Amount(cents);
  }

  static parse(text) {
    return new Amount(parseCents(text));
  }

  static sum(amounts) {
    return amounts.reduce((total, amount) => total.plus(amount), Amount.zero());
  }

  plus(other) {
    return new Amount(this.#value + other.#value);
  }

  minus(other) {
    return new Amount(this.#value - other.#value);
  }

  times(quantity) {
    return new Amount(this.#value * assertQuantity(quantity));
  }

  percent(rate) {
    return new Amount((this.#value * assertPercent(rate)) / 100);
  }

  lessPercent(rate) {
    return this.minus(this.percent(rate));
  }

  plusPercent(rate) {
    return this.plus(this.percent(rate));
  }

  isZero() {
    return this.cents() === 0;
  }

  cents() {
    return this.#value;
  }

  format() {
    return formatCents(this.cents());
  }

  toJSON() {
    return this.format();
  }
}
