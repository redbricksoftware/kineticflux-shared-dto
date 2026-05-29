import { ConnectorHealthStatusENUM } from '../shared/enums/connectorHealthStatus.enum.js';
/**
 * Per-vendor row for the connector-status table.
 */
export declare class ConnectorStatusRowDTO {
    vendor: string;
    displayName: string;
    status: ConnectorHealthStatusENUM;
    errorRatePct: number;
    p50LatencyMs: number | null;
    totalRuns: number;
}
