# Decisions

## ADR-001: Email storage

- Keep the case of the local part. Store the domain in lowercase.
- Compare addresses without case when the system looks for a duplicate.

## ADR-002: Password policy

- A password has 10 to 128 characters.
- The policy rejects common passwords, passwords with one repeated character, and passwords that contain the local part of the email address.

## ADR-003: Provider signup

- A provider signup needs a verified email address from the provider.
- A provider account is active at once. A form account stays pending until the user verifies the address.

## ADR-004: Email validation modes

Context: the newsletter import and the admin invite get addresses from partner systems and from other teams. These addresses often use plus addressing, IP-like local parts, or unusual characters. A rejected import line costs a support ticket.

Decision:

- `validateEmail` stays lenient by default. The default mode is part of the import contract with partners.
- Stricter rules for self-service signup go into strict mode, behind the `{ strict: true }` option of `validateEmail`.
- The signup service passes `{ strict: true }` for each signup path. The admin invite and the newsletter import use the default mode.
