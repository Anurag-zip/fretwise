// Seeded random numbers, so "exercise #n" or "example #n" is always the same. Pure functions.

/** mulberry32: a small, fast seeded generator returning numbers in [0, 1). */
export function rng(seed: number) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** Helpers bound to one generator: pick an item, an integer in a range, a coin flip. */
export function dice(seed: number) {
  const r = rng(seed)
  return {
    next: r,
    pick: <T,>(xs: readonly T[]): T => xs[Math.floor(r() * xs.length)],
    int: (lo: number, hi: number) => lo + Math.floor(r() * (hi - lo + 1)),
    chance: (p: number) => r() < p,
    shuffle: <T,>(xs: readonly T[]): T[] => {
      const out = [...xs]
      for (let i = out.length - 1; i > 0; i--) {
        const j = Math.floor(r() * (i + 1))
        ;[out[i], out[j]] = [out[j], out[i]]
      }
      return out
    },
  }
}
