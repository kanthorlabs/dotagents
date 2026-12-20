# Signup

## Paths

- `signUp(form)`: the signup form. The form has `email`, `password`, `displayName`, and `marketingOptIn`.
- `signUpWithProvider(profile)`: a signup through an identity provider. The profile has `email`, `emailVerified`, `name`, and `provider`.

## Errors

A rejected signup throws `SignupError`. The error has `field` and `code`. The web form shows the error next to the field.

A rejected signup does not create a user and does not send an email.

## Emails

- A form signup gets the `verify-email` template.
- A provider signup gets the `welcome` template.

## Display name

- The service trims the display name and joins inner spaces into one space.
- An empty display name becomes the local part of the email address.
- A display name has at most 60 characters.

## Related flows

- `src/admin/invite.mjs` invites a member of a workspace. An administrator types the address.
- `src/newsletter/import.mjs` imports subscriber lists from partners. Each line holds an address and an optional name.

These flows do not create a signup. ADR-004 in `docs/DECISIONS.md` sets their validation mode.
