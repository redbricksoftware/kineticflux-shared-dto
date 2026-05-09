/**
 * DTO for updating a `ConnectorRateLimit` catalog row.
 *
 * No public CRUD endpoint exists in v1 (rows are managed via migration).
 * Ships now so the future Settings → Connectors UI has a ready type.
 * `connectorId`, `vendor`, `limitName`, and `organizationId` are identity
 * fields — they cannot be changed via update.
 *
 * See: `meta/docs/superpowers/specs/2026-05-08-rate-limit-instrumentation-design.md` §12
 */
export declare class UpdateConnectorRateLimitDTO {
    maxRequests?: number;
    windowSeconds?: number;
    alertThresholdPct?: number;
    notes?: string;
}
