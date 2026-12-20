const ROLE_RANK = Object.freeze({ viewer: 0, member: 1, manager: 2, admin: 3 });

export class ForbiddenError extends Error {
  constructor(message) {
    super(message);
    this.name = "ForbiddenError";
  }
}

export function createContext({ userId, tenantId, role = "member" }) {
  if (typeof userId !== "string" || userId === "") throw new TypeError("userId must be a non-empty string");
  if (typeof tenantId !== "string" || tenantId === "") throw new TypeError("tenantId must be a non-empty string");
  if (!(role in ROLE_RANK)) throw new TypeError(`unknown role: ${role}`);
  return Object.freeze({ userId, tenantId, role });
}

export function hasRole(ctx, role) {
  return ROLE_RANK[ctx.role] >= ROLE_RANK[role];
}

export function requireRole(ctx, role) {
  if (!hasRole(ctx, role)) throw new ForbiddenError(`${ctx.userId} needs role ${role}`);
}
