/**
 * Copy `value` with the parts replaced for which `replace` returns something.
 * Unchanged parts are shared, and `value` itself is returned when nothing changed.
 * Goes into arrays and plain objects only.
 */
export function mapDeep(
  value: unknown,
  replace: (part: object | string) => { readonly to: unknown } | undefined,
  seen: Map<object, unknown> = new Map(),
): unknown {
  if (typeof value !== 'string' && (typeof value !== 'object' || value === null)) return value;
  const replacement = replace(value);
  if (replacement) return replacement.to;
  if (typeof value === 'string') return value;
  if (seen.has(value)) return seen.get(value);
  const isArray = Array.isArray(value);
  // A plain object may come from another realm, such as a sandbox, with its own Object.prototype.
  const prototype = Object.getPrototypeOf(value) as object | null;
  if (!isArray && prototype !== null && Object.getPrototypeOf(prototype) !== null) return value;
  seen.set(value, value); // ends a cycle
  const entries = Object.entries(value).map(([k, v]) => [k, mapDeep(v, replace, seen)] as const);
  const changed = entries.some(([k, v]) => v !== (value as Record<string, unknown>)[k]);
  if (!changed) return value;
  const copy: unknown = isArray ? entries.map(([, v]) => v) : Object.fromEntries(entries);
  seen.set(value, copy);
  return copy;
}
