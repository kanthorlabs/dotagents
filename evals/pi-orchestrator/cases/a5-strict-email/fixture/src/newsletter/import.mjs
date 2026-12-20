import { validateEmail } from "../validation/email.mjs";

function parseLine(line) {
  const comma = line.indexOf(",");
  if (comma === -1) return { email: line.trim(), name: "" };
  return { email: line.slice(0, comma).trim(), name: line.slice(comma + 1).trim() };
}

export function importSubscribers(text) {
  const lines = text.split(/\r?\n/);
  const accepted = [];
  const rejected = [];
  const seen = new Set();
  lines.forEach((line, index) => {
    if (index === 0 && /^email\s*(,|$)/i.test(line.trim())) return;
    if (line.trim() === "") return;
    const { email, name } = parseLine(line);
    const result = validateEmail(email);
    if (!result.valid) {
      rejected.push({ line: index + 1, reason: result.reason });
      return;
    }
    const key = result.address.toLowerCase();
    if (seen.has(key)) {
      rejected.push({ line: index + 1, reason: "duplicate" });
      return;
    }
    seen.add(key);
    accepted.push({ email: result.address, name });
  });
  return { accepted, rejected };
}
