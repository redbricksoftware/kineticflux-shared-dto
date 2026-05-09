/**
 * Health-band classification for a single connector vendor.
 *
 *   HEALTHY  — error rate < 1% over the window AND total > 0.
 *   DEGRADED — 1% <= error rate < 10%.
 *   ERROR    — error rate >= 10%, or most-recent terminal run is FAILED.
 *   PAUSED   — total = 0 over the window AND no active flow references the vendor.
 */
export declare enum ConnectorHealthStatusENUM {
    HEALTHY = "HEALTHY",
    DEGRADED = "DEGRADED",
    ERROR = "ERROR",
    PAUSED = "PAUSED"
}
