export class Emitter {
  constructor() {
    this.listeners = {};
  }

  on(event, listener) {
    (this.listeners[event] ||= []).push(listener);
    return () => this.off(event, listener);
  }

  once(event, listener) {
    const wrapper = (...args) => {
      listener(...args);
      this.off(event, wrapper);
    };
    return this.on(event, wrapper);
  }

  off(event, listener) {
    const list = this.listeners[event] || [];
    const index = list.indexOf(listener);
    if (index !== -1) list.splice(index, 1);
  }

  emit(event, ...args) {
    const list = this.listeners[event] || [];
    for (let index = 0; index < list.length; index += 1) list[index](...args);
    return list.length > 0;
  }

  listenerCount(event) {
    return (this.listeners[event] || []).length;
  }
}
