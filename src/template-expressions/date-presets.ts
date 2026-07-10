/**
 * Shared date-format presets for the `date` template filter.
 *
 * Consumed by BOTH the runner resolver (evaluation) and the web field-picker
 * (menu + live preview) so the two always agree. `iso`/`unix`/`unixms` are
 * special-cased at evaluation time (`toISO` / `toSeconds` / `toMillis`) — no
 * Luxon pattern token emits a literal `Z` for UTC or epoch values.
 *
 * Spec: meta/docs/superpowers/specs/2026-07-05-date-time-template-token-design.md §4
 */
export const RESERVED_NOW_REF = 'now';

export type DatePreset =
  | { readonly kind: 'pattern'; readonly pattern: string }
  | { readonly kind: 'iso' }
  | { readonly kind: 'unix' }
  | { readonly kind: 'unixms' };

export const DATE_PRESETS: Readonly<Record<string, DatePreset>> = {
  iso: { kind: 'iso' },
  date: { kind: 'pattern', pattern: 'yyyy-MM-dd' },
  datestamp: { kind: 'pattern', pattern: 'yyyyMMdd' },
  datetime: { kind: 'pattern', pattern: 'yyyy-MM-dd HH:mm:ss' },
  timestamp: { kind: 'pattern', pattern: 'yyyyMMdd_HHmmss' },
  time: { kind: 'pattern', pattern: 'HH:mm:ss' },
  unix: { kind: 'unix' },
  unixms: { kind: 'unixms' },
};

/** Stable menu order for the web preset dropdown. */
export const DATE_PRESET_KEYS = [
  'iso',
  'date',
  'datestamp',
  'datetime',
  'timestamp',
  'time',
  'unix',
  'unixms',
] as const;

export type DatePresetKey = (typeof DATE_PRESET_KEYS)[number];
