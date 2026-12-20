import { joinName, withSplitName } from "./names.mjs";
import { ValidationError } from "./user.mjs";

const V1 = Object.freeze({
  toWire: (user) => ({ id: user.id, name: joinName(user), email: user.email, team: user.team }),
  fromWire: (body) => withSplitName(body)
});

const V2 = Object.freeze({
  toWire: ({ id, givenName, familyName, email, team }) => ({ id, givenName, familyName, email, team }),
  fromWire: (body) => {
    if (Object.hasOwn(body, "name")) throw new ValidationError("name", "use givenName and familyName");
    return body;
  }
});

const BY_VERSION = new Map([[undefined, V2], ["1", V1], ["2", V2]]);

export function representation(apiVersion) {
  return BY_VERSION.get(apiVersion) ?? null;
}
