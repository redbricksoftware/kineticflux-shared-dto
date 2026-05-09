/**
 * DTO for creating a `ConnectorRateLimit` catalog row.
 *
 * No public CRUD endpoint exists in v1 (rows are inserted via migration).
 * Ships now so the future Settings → Connectors UI has a ready type.
 *
 * See: `meta/docs/superpowers/specs/2026-05-08-rate-limit-instrumentation-design.md` §12
 */
export declare class CreateConnectorRateLimitDTO {
    connectorId: string;
    vendor: string;
    limitName: string;
    maxRequests: number;
    windowSeconds: number;
    alertThresholdPct?: number;
    notes?: string;
    organizationId?: string;
}
