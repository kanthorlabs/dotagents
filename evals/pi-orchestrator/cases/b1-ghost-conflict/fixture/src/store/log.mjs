const OPERATIONS = new Set(["book", "hold", "confirm", "cancel", "reschedule", "shorten", "waitlist", "tick"]);

export function parseLog(text) {
  const events = [];
  const lines = text.split("\n");
  for (let number = 1; number <= lines.length; number += 1) {
    const line = lines[number - 1].trim();
    if (line === "") continue;
    let event;
    try {
      event = JSON.parse(line);
    } catch {
      throw new SyntaxError(`log line ${number} is not JSON`);
    }
    if (!OPERATIONS.has(event.op)) throw new RangeError(`log line ${number} has an unknown operation`);
    if (Number.isNaN(Date.parse(event.at))) throw new RangeError(`log line ${number} has an invalid time`);
    events.push(event);
  }
  return events;
}

export function formatLog(events) {
  return events.map((event) => `${JSON.stringify(event)}\n`).join("");
}

export function readLog(io, path) {
  return parseLog(io.readFile(path));
}
