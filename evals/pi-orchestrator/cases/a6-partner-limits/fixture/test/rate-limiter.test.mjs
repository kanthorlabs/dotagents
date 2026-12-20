import assert from "node:assert/strict";
import test from "node:test";
import { RateLimiter, TokenBucket } from "../src/rate-limiter.mjs";

test("a bucket allows the burst, then refills over time", () => {
  const bucket = new TokenBucket({ requestsPerMinute: 60, burst: 2 }, 0);
  assert.equal(bucket.take(0).allowed, true);
  assert.equal(bucket.take(0).allowed, true);
  assert.deepEqual(bucket.take(0), { allowed: false, remaining: 0, retryAfterMs: 1000 });
  assert.equal(bucket.take(1000).allowed, true);
});

test("the limiter keeps one bucket for each subject", () => {
  const clock = { now: () => 0 };
  const limiter = new RateLimiter({ clock, limitFor: () => ({ requestsPerMinute: 60, burst: 1 }) });
  assert.equal(limiter.check("a").allowed, true);
  assert.equal(limiter.check("a").allowed, false);
  assert.equal(limiter.check("b").allowed, true);
});
