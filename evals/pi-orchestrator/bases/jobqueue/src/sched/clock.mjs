export function createClock(start = 0) {
  let current = start;

  function set(value) {
    if (!Number.isFinite(value)) throw new TypeError("the clock needs a finite time");
    if (value < current) throw new RangeError("the clock cannot move back");
    current = value;
    return current;
  }

  return {
    now: () => current,
    set,
    advance: (ms) => set(current + ms)
  };
}
