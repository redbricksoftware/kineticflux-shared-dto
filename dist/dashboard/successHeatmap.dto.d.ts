/**
 * One cell of the execution-success heatmap — a (flow, hour-of-day) bucket
 * over the fixed 24h window. Sparse: only flow/hour pairs with at least one
 * run produce a cell.
 *
 * Per spec §5.8 — the heatmap window is always last-24h regardless of the
 * dashboard time-range selector.
 */
export declare class SuccessHeatmapCellDTO {
    flowId: string;
    hour: number;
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
