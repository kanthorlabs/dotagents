import { globalLimit, loadLimits } from "./limits.mjs";
import { RateLimiter } from "./rate-limiter.mjs";

function respond(status, body, headers = {}) {
  return { status, headers, body };
}

export function createGateway({ partners, upstream, clock, env, limits = loadLimits({ env }) }) {
  const limiter = new RateLimiter({ clock, limitFor: () => globalLimit(limits) });
  const stats = new Map();

  function count(partnerId, outcome) {
    const entry = stats.get(partnerId) ?? { allowed: 0, limited: 0 };
    entry[outcome] += 1;
    stats.set(partnerId, entry);
  }

  async function handle(request) {
    const partner = partners.identify(request.headers?.["x-api-key"]);
    if (!partner) return respond(401, { error: "unauthorized" });
    const decision = limiter.check(partner.id);
    const rateHeaders = { "x-ratelimit-limit": String(decision.limit), "x-ratelimit-remaining": String(decision.remaining) };
    if (!decision.allowed) {
      count(partner.id, "limited");
      return respond(429, { error: "rate_limited" }, { ...rateHeaders, "retry-after": String(Math.ceil(decision.retryAfterMs / 1000)) });
    }
    count(partner.id, "allowed");
    const response = await upstream({ ...request, partner: partner.id });
    return { ...response, headers: { ...response.headers, ...rateHeaders } };
  }

  function usage() {
    return Object.fromEntries([...stats.entries()].sort(([left], [right]) => (left < right ? -1 : 1)));
  }

  return { handle, usage };
}
