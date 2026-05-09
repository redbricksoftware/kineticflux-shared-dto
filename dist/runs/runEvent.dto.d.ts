export declare const RUN_EVENT_TYPES: readonly ["run-started", "vertex-started", "vertex-built", "vertex-failed", "vertex-failed-handled", "vertex-cancelled", "vertex-skipped", "run-finished"];
export type RunEventType = typeof RUN_EVENT_TYPES[number];
export interface RunErrorSummary {
    errorType: string;
    message: string;
}
export interface VertexOutputSummary {
    keys: string[];
    size: number;
}
export type RunEvent = {
    type: 'run-started';
    runId: string;
    ts: string;
} | {
    type: 'vertex-started';
    runId: string;
    vertexId: string;
    ts: string;
} | {
    type: 'vertex-built';
    runId: string;
    vertexId: string;
    ts: string;
    outputSummary?: VertexOutputSummary;
} | {
    type: 'vertex-failed';
    runId: string;
    vertexId: string;
    ts: string;
    error: RunErrorSummary;
} | {
    type: 'vertex-failed-handled';
    runId: string;
    vertexId: string;
    ts: string;
    error: RunErrorSummary;
} | {
    type: 'vertex-cancelled';
    runId: string;
    vertexId: string;
    ts: string;
} | {
    type: 'vertex-skipped';
    runId: string;
    vertexId: string;
    ts: string;
    reason: 'upstream-failed' | 'upstream-cancelled' | 'reused-from-prior-run' | 'conditional-branch-not-taken';
    reusedFromRunId?: string;
} | {
    type: 'run-finished';
    runId: string;
    ts: string;
    status: 'SUCCEEDED' | 'FAILED' | 'TIMED_OUT' | 'CANCELLED';
};
