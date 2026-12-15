/*
 * Helpers for the bilingual copy tests (EDU-81, `landing.spec.ts`, `site.spec.ts`).
 * Not a spec file: it only walks the typed copy objects.
 */

/** Keys whose values identify an entry and must be equal in both languages. */
const ID_KEYS = new Set(['id', 'key', 'anchor'])

/**
 * The structure of a copy object: every text becomes the placeholder "text", ids, keys and
 * anchors keep their values, arrays keep their length and order. Two languages with the same
 * shape have the same keys, list lengths and ids.
 */
export function copyShape(value: unknown, key = ''): unknown {
  if (typeof value === 'string') return ID_KEYS.has(key) ? value : 'text'
  if (Array.isArray(value)) return value.map((item) => copyShape(item))
  if (value !== null && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, copyShape(v, k)]))
  }
  return value
}

/** Every string of a copy object (texts, ids, labels). */
export function copyStrings(value: unknown): string[] {
  if (typeof value === 'string') return [value]
  if (Array.isArray(value)) return value.flatMap(copyStrings)
  if (value !== null && typeof value === 'object') return Object.values(value).flatMap(copyStrings)
  return []
}
