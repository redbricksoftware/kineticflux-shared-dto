/**
 * One cell of the execution-success heatmap — a (flow, calendar-day) bucket
 * over the fixed 30-day window. Sparse: only flow/day pairs with at least
 * one run produce a cell.
 *
 * The widget renders one column per day for the last 30 days regardless of
 * the global time-range selector (the selector is greyed for this card).
 * Overrides spec §5.8 which originally specified a 24h × hour-of-day grid.
 */
export declare class SuccessHeatmapCellDTO {
    flowId: string;
    bucket: string;
    successPct: number;
    totalRuns: number;
}
/**
 * Execution-success heatmap payload. `flowIds` is the ordered y-axis (most-
 * recent activity first, capped at 12 per spec §5.8); `cells` is sparse so a
 * flow with traffic in only some hours is not padded with zeros on the wire.
 */
export declare class SuccessHeatmapDTO {
    flowIds: string[];
    flowNames: Record<string, string>;
    cells: SuccessHeatmapCellDTO[];
}
