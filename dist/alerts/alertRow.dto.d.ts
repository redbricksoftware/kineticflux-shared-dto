import { AlertKindENUM, AlertSeverityENUM, AlertSourceENUM } from './alert.enum.js';
/**
 * Read-side projection of `Alert` for the dashboard widget and list endpoint.
 *
 * Timestamps come over the wire as ISO strings (not Date objects). `ageMs` is
 * a server-computed convenience for the UI ("seen 12m ago") so the client
 * doesn't have to re-parse + diff.
 */
export declare class AlertRowDTO {
    alertId: string;
    organizationId: string;
    kind: AlertKindENUM;
    severity: AlertSeverityENUM;
    title: string;
    body: string | null;
    source: AlertSourceENUM;
    sourceId: string | null;
    impact: Record<string, unknown>;
    ackedAt: string | null;
    ackedByUserId: string | null;
    resolvedAt: string | null;
    relatedAlertId: string | null;
    createdAt: string;
    ageMs: number;
}
export declare class AlertRowListDTO {
    items: AlertRowDTO[];
    nextCursor: string | null;
}
