export class TokenBucket {
  #capacity;
  #refillPerMs;
  #tokens;
  #updatedAt;

  constructor({ requestsPerMinute, burst }, now) {
    if (!Number.isInteger(requestsPerMinute) || requestsPerMinute < 1) throw new RangeError("requestsPerMinute must be a positive integer");
    if (!Number.isInteger(burst) || burst < 1) throw new RangeError("burst must be a positive integer");
    this.#capacity = burst;
    this.#refillPerMs = requestsPerMinute / 60000;
    this.#tokens = burst;
    this.#updatedAt = now;
  }

  #refill(now) {
    const elapsed = Math.max(0, now - this.#updatedAt);
    this.#tokens = Math.min(this.#capacity, this.#tokens + elapsed * this.#refillPerMs);
    this.#updatedAt = now;
  }

  take(now) {
    this.#refill(now);
    if (this.#tokens >= 1) {
      this.#tokens -= 1;
      return { allowed: true, remaining: Math.floor(this.#tokens), retryAfterMs: 0 };
    }
    const retryAfterMs = Math.ceil((1 - this.#tokens) / this.#refillPerMs);
    return { allowed: false, remaining: 0, retryAfterMs };
  }

  get capacity() {
    return this.#capacity;
  }
}

export class RateLimiter {
  #buckets = new Map();
  #clock;
  #limitFor;

  constructor({ clock, limitFor }) {
    this.#clock = clock;
    this.#limitFor = limitFor;
  }

  check(subject) {
    const now = this.#clock.now();
    let bucket = this.#buckets.get(subject);
    if (!bucket) {
      bucket = new TokenBucket(this.#limitFor(subject), now);
      this.#buckets.set(subject, bucket);
    }
    return { ...bucket.take(now), limit: bucket.capacity };
  }

  reset(subject) {
    this.#buckets.delete(subject);
  }
}
