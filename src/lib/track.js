export const smooth = (t) => t * t * (3 - 2 * t)

/** keys: [[position, { prop: value }], ...]. Values hold between equal keys. */
export function track(tl, target, keys, ease = smooth) {
  for (let i = 1; i < keys.length; i++) {
    const [start, from] = keys[i - 1]
    const [end, to] = keys[i]
    const props = {}
    for (const p in to) props[p] = [from[p], to[p]]
    tl.add(target, { ...props, duration: Math.max(end - start, 0.01), ease }, start)
  }
  return tl
}
