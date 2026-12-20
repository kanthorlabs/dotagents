import { validateEmail } from "../validation/email.mjs";

const ROLES = new Set(["viewer", "editor", "admin"]);
const INVITE_DAYS = 7;

export function createInviteService({ users, mailer, clock, newId }) {
  const invites = new Map();

  async function invite(rawEmail, role = "viewer") {
    if (!ROLES.has(role)) return Object.freeze({ ok: false, reason: "unknown_role" });
    const result = validateEmail(rawEmail);
    if (!result.valid) return Object.freeze({ ok: false, reason: result.reason });
    if (users.findByEmail(result.address)) return Object.freeze({ ok: false, reason: "already_member" });
    const now = clock();
    const record = Object.freeze({
      id: newId(),
      email: result.address,
      role,
      createdAt: now.toISOString(),
      expiresAt: new Date(now.getTime() + INVITE_DAYS * 86_400_000).toISOString()
    });
    invites.set(record.id, record);
    await mailer.send({ to: record.email, template: "invite", data: { inviteId: record.id, role } });
    return Object.freeze({ ok: true, invite: record });
  }

  function pending() {
    const now = clock().getTime();
    return [...invites.values()].filter((record) => Date.parse(record.expiresAt) > now);
  }

  return Object.freeze({ invite, pending });
}
