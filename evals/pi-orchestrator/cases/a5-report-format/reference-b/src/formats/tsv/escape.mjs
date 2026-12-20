export function escapeTsv(text) {
  let result = "";
  for (const character of text) {
    if (character === "\\") result += "\\\\";
    else if (character === "\t") result += "\\t";
    else if (character === "\n") result += "\\n";
    else if (character === "\r") result += "\\r";
    else result += character;
  }
  return result;
}
