import { createHmac, timingSafeEqual } from "node:crypto";

const HEADER_PATTERN = /^t=(\d+),v1=([0-9a-f]{64})$/;

function digest(body, secret, timestamp) {
  return createHmac("sha256", secret).update(`${timestamp}.${body}`).digest("hex");
}

export function sign(body, secret, timestamp) {
  if (typeof secret !== "string" || secret.length < 16) throw new RangeError("Webhook secret too short");
  if (!Number.isInteger(timestamp) || timestamp < 0) throw new RangeError("Invalid signature timestamp");
  return `t=${timestamp},v1=${digest(body, secret, timestamp)}`;
}

export function verify(body, header, secret, { now, toleranceSeconds = 300 } = {}) {
  const match = HEADER_PATTERN.exec(header ?? "");
  if (!match) return false;
  const timestamp = Number(match[1]);
  if (now !== undefined && Math.abs(Math.floor(now / 1000) - timestamp) > toleranceSeconds) return false;
  const expected = Buffer.from(digest(body, secret, timestamp), "hex");
  const actual = Buffer.from(match[2], "hex");
  return expected.length === actual.length && timingSafeEqual(expected, actual);
}
