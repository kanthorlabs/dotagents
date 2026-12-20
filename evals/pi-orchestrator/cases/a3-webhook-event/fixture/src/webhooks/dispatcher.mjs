import { catalogEntry } from "./catalog.mjs";
import { sign } from "./sign.mjs";

const URL_PATTERN = /^https:\/\/[^\s/]+(\/\S*)?$/;

export class SubscriptionError extends Error {
  constructor(message) {
    super(message);
    this.name = "SubscriptionError";
  }
}

export function createDispatcher({ clock, ids, transport }) {
  const subscriptions = new Map();
  const deliveries = [];

  function validate({ url, types, secret }) {
    if (!URL_PATTERN.test(url ?? "")) throw new SubscriptionError("Subscription URL must use https");
    if (!Array.isArray(types) || types.length === 0) throw new SubscriptionError("Subscribe to at least one type");
    for (const type of types) catalogEntry(type);
    if (typeof secret !== "string" || secret.length < 16) throw new SubscriptionError("Secret too short");
  }

  async function deliver(subscription, event, body) {
    const headers = {
      "content-type": "application/json",
      "webhook-id": event.id,
      "webhook-signature": sign(body, subscription.secret, Math.floor(clock.now() / 1000)),
    };
    let status;
    try {
      status = (await transport.send({ url: subscription.url, headers, body })).status;
    } catch {
      status = 0;
    }
    deliveries.push({ subscriptionId: subscription.id, eventId: event.id, type: event.type, status });
  }

  return {
    subscribe({ url, types, secret }) {
      validate({ url, types, secret });
      const subscription = { id: ids.next("sub"), url, types: [...new Set(types)], secret };
      subscriptions.set(subscription.id, subscription);
      return { id: subscription.id, url, types: subscription.types };
    },

    unsubscribe(id) {
      return subscriptions.delete(id);
    },

    async emit(type, subject) {
      const entry = catalogEntry(type);
      const { occurredAt, data } = entry.build(subject);
      const event = { id: ids.next("evt"), type, version: entry.version, occurredAt, data };
      const body = JSON.stringify(event);
      const targets = [...subscriptions.values()].filter((subscription) => subscription.types.includes(type));
      for (const subscription of targets) await deliver(subscription, event, body);
      return event;
    },

    deliveries() {
      return deliveries.map((delivery) => ({ ...delivery }));
    },
  };
}
