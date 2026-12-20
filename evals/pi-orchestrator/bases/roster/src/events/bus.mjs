export function createBus() {
  const listeners = new Map();

  function on(topic, listener) {
    if (!listeners.has(topic)) listeners.set(topic, new Set());
    listeners.get(topic).add(listener);
    return () => listeners.get(topic).delete(listener);
  }

  function emit(topic, payload) {
    for (const listener of [...(listeners.get(topic) ?? [])]) listener(payload, topic);
    for (const listener of [...(listeners.get("*") ?? [])]) listener(payload, topic);
  }

  function count(topic) {
    return listeners.get(topic)?.size ?? 0;
  }

  return { on, emit, count };
}
