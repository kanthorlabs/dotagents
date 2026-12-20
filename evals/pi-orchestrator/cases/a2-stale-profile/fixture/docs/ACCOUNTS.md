# Accounts

## Users

A user has an id, an email address, a display name, and a time zone.
The repository stores the email address as the user entered it. Email comparison is case-insensitive.
Two users cannot have the same email address.

## Sessions

A user signs in with the email address in any letter case.
The session claims hold the user id (`sub`) and the stored email address at sign-in.
The claims do not change during the session, also after an email change.
`GET /me/sessions` lists the active sessions of the user. `DELETE /me/sessions/:id` revokes one session.
A revoked session cannot authenticate, and it is no longer in the list.

## Profile page

`GET /me/profile` returns the profile of the signed-in user. The profile entry is keyed by the email in the claims.
`PATCH /me/profile` changes the display name or the time zone. `PUT /me/email` changes the email address.
After a change, the profile page shows the new data.
