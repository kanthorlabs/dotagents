export const ErrorCode = Object.freeze({
  UNKNOWN_COMMAND: "UNKNOWN_COMMAND",
  INVALID_INPUT: "INVALID_INPUT",
  NOT_FOUND: "PROJECT_NOT_FOUND",
  NAME_TAKEN: "PROJECT_NAME_TAKEN",
  NOT_OWNER: "PROJECT_NOT_OWNER",
  READ_ONLY: "PROJECT_READ_ONLY"
});

const KNOWN_CODES = new Set(Object.values(ErrorCode));

export class CommandError extends Error {
  constructor(code, message, details = {}) {
    if (!KNOWN_CODES.has(code)) throw new TypeError(`unknown error code: ${code}`);
    super(message);
    this.name = "CommandError";
    this.code = code;
    this.details = Object.freeze({ ...details });
  }

  toJSON() {
    return { code: this.code, message: this.message, details: this.details };
  }
}

export function isCommandError(error, code) {
  return error instanceof CommandError && (code === undefined || error.code === code);
}
