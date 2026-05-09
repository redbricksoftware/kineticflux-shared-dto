/**
 * Connector-health donut payload — one count per health band plus a total.
 */
export declare class ConnectorHealthDTO {
    healthy: number;
    degraded: number;
    error: number;
    paused: number;
    total: number;
}
