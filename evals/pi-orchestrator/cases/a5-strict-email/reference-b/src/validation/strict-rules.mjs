const MAX_LOCAL_LENGTH = 64;
const STRICT_LOCAL = /^[A-Za-z0-9._%+-]+$/;
const TOP_LEVEL_DOMAIN = /^[a-z]{2,63}$/i;

export const STRICT_RULES = Object.freeze([
  { reason: "local_too_long", accepts: (local) => local.length <= MAX_LOCAL_LENGTH },
  { reason: "plus_address", accepts: (local) => !local.includes("+") },
  { reason: "local_characters", accepts: (local) => STRICT_LOCAL.test(local) },
  {
    reason: "dot_placement",
    accepts: (local) => !local.startsWith(".") && !local.endsWith(".") && !local.includes("..")
  },
  { reason: "top_level_domain", accepts: (local, domain) => TOP_LEVEL_DOMAIN.test(domain.split(".").at(-1)) }
]);

export function firstStrictViolation(local, domain) {
  return STRICT_RULES.find((rule) => !rule.accepts(local, domain))?.reason ?? null;
}
