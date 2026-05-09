/**
 * Direction of the KPI delta vs the immediately preceding equal-length window.
 * Type alias rather than enum so the value lives entirely in the DTO surface.
 */
export type KpiDeltaDirection = 'UP' | 'DOWN' | 'FLAT';
/**
 * Single KPI value with its previous-window comparison.
 */
export declare class KpiValueDTO {
    current: number;
    previous: number | null;
    deltaPct: number | null;
    deltaDirection: KpiDeltaDirection;
}
/**
 * Headline KPI strip — five at-a-glance numbers for the dashboard top row.
 *
 * `slaCompliancePct` in v1 = `100 - errorRatePct.current` (no per-flow SLA
 * targets exist yet — see spec §11 Q4). The DTO shape is stable so the math
 * can swap without changing the wire contract.
 */
export declare class DashboardKpisDTO {
    activeConnectors: KpiValueDTO;
    eventsPerMin: KpiValueDTO;
    errorRatePct: KpiValueDTO;
    avgLatencyMs: KpiValueDTO;
    slaCompliancePct: KpiValueDTO;
    generatedAt: string;
    windowStart: string;
    windowEnd: string;
}
