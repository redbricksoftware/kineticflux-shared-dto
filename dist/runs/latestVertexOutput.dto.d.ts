/** What of an output is not in an answer, because it was too large for the run history. */
export declare class OutputNotKeptDTO {
    everything: boolean;
    fields: string[];
}
/**
 * Wire DTO for
 * `GET /organizations/:orgId/flows/:flowId/vertices/:vertexId/latest-output`.
 *
 * Returns the per-vertex output map from the most recent FlowRun that
 * produced output for the requested vertex. The Data Mapper modal calls
 * this to seed its Source pane when an upstream edge is wired into its
 * `source` input (see
 * `meta/docs/superpowers/specs/2026-05-16-data-mapper-upstream-source-design.md`).
 *
 * All three fields are null when no run for this (flowId, vertexId) has
 * ever produced output — the caller renders the no-run-yet state.
 */
export declare class LatestVertexOutputDTO {
    flowRunId: string | null;
    output: Record<string, unknown> | null;
    capturedAt: string | null;
    notKept?: OutputNotKeptDTO | null;
}
