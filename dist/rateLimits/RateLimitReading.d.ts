/**
 * A snapshot of the current rate-limit state for one (orgId, vendor, limitName) triple.
 *
 * Returned by both `RateLimiter.consume()` and `RateLimiter.read()`.
 * Fields that depend on a catalog row are nullable — they are null when no
 * `ConnectorRateLimit` row exists for the given (vendor, limitName).
 *
 * This file has NO NestJS / TypeORM imports — it is safe to import from `web/`.
 */
export interface RateLimitReading {
    /** Number of calls recorded in the trailing window, including the current one (if consume). */
    current: number;
    /** Vendor-published maximum from the catalog row; null when no catalog row exists. */
    max: number | null;
    /** `floor(current / max * 100)`; null when `max` is null. */
    utilizationPct: number | null;
    /** `max(0, max - current)`; null when `max` is null. */
    remaining: number | null;
    /** Window length in seconds from the catalog row; null when no catalog row exists. */
    windowSeconds: number | null;
    /** Unix millisecond timestamp at the moment the reading was taken. */
    observedAt: number;
}
