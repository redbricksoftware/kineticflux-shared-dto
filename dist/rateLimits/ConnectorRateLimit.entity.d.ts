import { Relation } from 'typeorm';
import { StandardFields } from '../shared/models/standardField.entity.js';
import { Connector } from '../connectors/connector.entity.js';
/**
 * Catalog of vendor-published rate limits.
 *
 * Read-mostly. Rows are inserted via seed migration; per-org overrides are out
 * of scope for v1 (organizationId is nullable — null = global default).
 *
 * Unique on (connectorId, limitName, organizationId) so a global default and a
 * future per-org override can coexist without a UNION.
 *
 * See: `meta/docs/superpowers/specs/2026-05-08-rate-limit-instrumentation-design.md` §3.2
 */
export declare class ConnectorRateLimit {
    connectorRateLimitId: string;
    connectorId: string;
    connector: Relation<Connector>;
    vendor: string;
    limitName: string;
    maxRequests: number;
    windowSeconds: number;
    alertThresholdPct: number;
    notes: string | null;
    organizationId: string | null;
    standardFields: StandardFields;
}
