import { AlertSeverityENUM } from '../alerts/alert.enum.js';
/**
 * Thin per-alert row for the dashboard "Recent alerts" widget. Mapped from
 * `AlertRowDTO` by the dashboard's alerts service. The fuller `AlertRowDTO`
 * remains available via `GET /organizations/:orgId/alerts` for the dedicated
 * alerts surface; this DTO is intentionally minimal so the dashboard widget
 * stays cheap.
 */
export declare class DashboardAlertDTO {
    alertId: string;
    severity: AlertSeverityENUM;
    title: string;
    ageMs: number;
    sourceRunId: string | null;
}
