export class SignupError extends Error {
  constructor(field, code) {
    super(`Signup rejected: ${field} ${code}`);
    this.name = "SignupError";
    this.field = field;
    this.code = code;
  }
}
