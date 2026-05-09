/**
 * Response shape for `GET /organizations/:orgId/rate-limits`.
 *
 * Each element represents the current sliding-window state for one
 * (vendor, limitName) pair that exists in the `connector_rate_limits` catalog.
 * The array is ordered by `utilizationPct DESC NULLS LAST`.
 *
 * See: `meta/docs/superpowers/specs/2026-05-08-rate-limit-instrumentation-design.md` §7.2
 */
export declare class CurrentRateLimitDTO {
    vendor: string;
    limitName: string;
    windowSeconds: number;
    maxRequests: number | null;
    current: number;
    utilizationPct: number | null;
    alertThresholdPct: number;
    observedAt: string;
}
