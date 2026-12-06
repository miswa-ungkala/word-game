// A small seeded random generator (mulberry32), so a screenshot run with
// ?seed=N always stages the same rack, and a normal game is different each time.

/** @param {number} seed any integer; returns a function giving [0, 1). */
export function createRandom(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Pick one element of `items` with `rand`. */
export function pick(rand, items) {
  return items[Math.floor(rand() * items.length)];
}

/** A shuffled copy of `items`, using `rand`. */
export function shuffled(rand, items) {
  const out = items.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}
