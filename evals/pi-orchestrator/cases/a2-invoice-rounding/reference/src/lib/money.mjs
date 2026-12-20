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

function gcd(a, b) {
  let x = a < 0n ? -a : a;
  let y = b;
  while (y !== 0n) [x, y] = [y, x % y];
  return x === 0n ? 1n : x;
}

function floorDiv(numerator, denominator) {
  const quotient = numerator / denominator;
  return numerator % denominator !== 0n && numerator < 0n ? quotient - 1n : quotient;
}

function percentFraction(rate) {
  if (typeof rate !== "number" || !Number.isFinite(rate)) throw new MoneyError(`Invalid percent: ${rate}`);
  const [whole, decimals = ""] = String(Math.abs(rate)).split(".");
  const scale = 10n ** BigInt(decimals.length);
  const numerator = BigInt(whole + decimals) * (rate < 0 ? -1n : 1n);
  return [numerator, scale * 100n];
}

function assertQuantity(quantity) {
  if (!Number.isInteger(quantity) || quantity < 0) throw new MoneyError(`Invalid quantity: ${quantity}`);
  return BigInt(quantity);
}

export class Amount {
  #numerator;
  #denominator;

  constructor(cents, denominator = 1n) {
    if (typeof cents === "number") {
      if (!Number.isInteger(cents)) throw new MoneyError(`Invalid cents: ${cents}`);
      cents = BigInt(cents);
    }
    const divisor = gcd(cents, denominator);
    this.#numerator = cents / divisor;
    this.#denominator = denominator / divisor;
  }

  static zero() {
    return new Amount(0n);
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
    return new Amount(
      this.#numerator * other.#denominator + other.#numerator * this.#denominator,
      this.#denominator * other.#denominator,
    );
  }

  minus(other) {
    return new Amount(
      this.#numerator * other.#denominator - other.#numerator * this.#denominator,
      this.#denominator * other.#denominator,
    );
  }

  times(quantity) {
    return new Amount(this.#numerator * assertQuantity(quantity), this.#denominator);
  }

  percent(rate) {
    const [numerator, denominator] = percentFraction(rate);
    return new Amount(this.#numerator * numerator, this.#denominator * denominator);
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
    return Number(floorDiv(2n * this.#numerator + this.#denominator, 2n * this.#denominator));
  }

  format() {
    return formatCents(this.cents());
  }

  toJSON() {
    return this.format();
  }
}
