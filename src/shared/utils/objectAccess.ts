/**
 * Safe accessors for loosely-typed JSON returned by vendor HTTP APIs.
 *
 * Connector `_shared.ts` clients call `fetch(...).json()` which is typed
 * `unknown` (or should be). Rather than cast the response to `any` — which
 * re-introduces the `no-unsafe-*` family across every field read — the mapper
 * functions accept `unknown` and reach into the payload through these helpers.
 * They never throw: a non-object value reads as an empty record, so the
 * existing `String(x ?? '')` / `Number(x ?? 0)` defaulting in the mappers
 * continues to work unchanged.
 *
 * This module is dependency-free. The runner's connectors import it as
 * `src/connectors/_objectAccess.ts`.
 */

/** View an unknown value as a string-keyed record (empty record if not an object). */
export function asRecord(value: unknown): Record<string, unknown> {
  return typeof value === 'object' && value !== null
    ? (value as Record<string, unknown>)
    : {};
}

/** Read `value[key]` safely; returns `undefined` for non-objects or missing keys. */
export function prop(value: unknown, key: string): unknown {
  return asRecord(value)[key];
}

/** View an unknown value as an array of unknowns (empty array if not an array). */
export function asArray(value: unknown): unknown[] {
  return Array.isArray(value) ? (value as unknown[]) : [];
}

/**
 * Coerce an unknown value to a string, defaulting nullish (and objects, which
 * would otherwise stringify to `[object Object]`) to `fallback`. Mirrors the
 * `String(x ?? '')` idiom the connector mappers used against `any`, but is
 * type-safe against `unknown`.
 */
export function str(value: unknown, fallback = ''): string {
  if (value === null || value === undefined) return fallback;
  if (typeof value === 'string') return value;
  if (typeof value === 'number' || typeof value === 'boolean' || typeof value === 'bigint') {
    return String(value);
  }
  return fallback;
}

/** Coerce an unknown value to a number, defaulting non-numeric input to `fallback`. */
export function num(value: unknown, fallback = 0): number {
  if (typeof value === 'number') return value;
  if (typeof value === 'string' || typeof value === 'bigint' || typeof value === 'boolean') {
    const n = Number(value);
    return Number.isNaN(n) ? fallback : n;
  }
  return fallback;
}

/** An amount of money, or null when it is missing or cannot be read: 0 would say that nothing is owed. (runner-264-02) */
export function amountOf(value: unknown): number | null {
  const amount = typeof value === 'string' && value.trim() !== '' ? Number(value) : value;
  return typeof amount === 'number' && Number.isFinite(amount) ? amount : null;
}

/** Coerce an unknown value to a boolean (JS truthiness). */
export function bool(value: unknown): boolean {
  return Boolean(value);
}
