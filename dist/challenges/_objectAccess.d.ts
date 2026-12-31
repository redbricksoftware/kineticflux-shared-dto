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
 * This module is dependency-free and lives under `src/connectors/` so every
 * vendor bundle can import it (`from '../_objectAccess.js'`).
 */
/** View an unknown value as a string-keyed record (empty record if not an object). */
export declare function asRecord(value: unknown): Record<string, unknown>;
/** Read `value[key]` safely; returns `undefined` for non-objects or missing keys. */
export declare function prop(value: unknown, key: string): unknown;
/** View an unknown value as an array of unknowns (empty array if not an array). */
export declare function asArray(value: unknown): unknown[];
/**
 * Coerce an unknown value to a string, defaulting nullish (and objects, which
 * would otherwise stringify to `[object Object]`) to `fallback`. Mirrors the
 * `String(x ?? '')` idiom the connector mappers used against `any`, but is
 * type-safe against `unknown`.
 */
export declare function str(value: unknown, fallback?: string): string;
/** Coerce an unknown value to a number, defaulting non-numeric input to `fallback`. */
export declare function num(value: unknown, fallback?: number): number;
/** An amount of money, or null when it is missing or cannot be read: 0 would say that nothing is owed. (runner-264-02) */
export declare function amountOf(value: unknown): number | null;
/** Coerce an unknown value to a boolean (JS truthiness). */
export declare function bool(value: unknown): boolean;
