// SSE wire format for per-vertex run events. Stable contract — once flows
// are running in production, changes here ripple to every web client.

export const RUN_EVENT_TYPES = [
  'run-started',
  'vertex-started',
  'vertex-built',
  'vertex-failed',
  'vertex-failed-handled',
  'vertex-cancelled',
  'vertex-skipped',
  'run-finished',
] as const;
export type RunEventType = typeof RUN_EVENT_TYPES[number];

export interface RunErrorSummary {
  errorType: string;       // 'ValidationError' | 'ComponentExecutionError' | 'TimeoutError' | 'AbortError' | 'Unknown'
  message: string;         // single-line, sanitized — no stack, no PII
}

export interface VertexOutputSummary {
  keys: string[];          // top-level output keys for the canvas to surface
  size: number;            // serialized byte length, capped to a sentinel value
}

export type RunEvent =
  | { type: 'run-started';            runId: string; ts: string }
  | { type: 'vertex-started';         runId: string; vertexId: string; ts: string }
  | { type: 'vertex-built';           runId: string; vertexId: string; ts: string;
                                      outputSummary?: VertexOutputSummary }
  | { type: 'vertex-failed';          runId: string; vertexId: string; ts: string;
                                      error: RunErrorSummary }
  | { type: 'vertex-failed-handled';  runId: string; vertexId: string; ts: string;
                                      error: RunErrorSummary }
  | { type: 'vertex-cancelled';       runId: string; vertexId: string; ts: string }
  | { type: 'vertex-skipped';         runId: string; vertexId: string; ts: string;
                                      reason: 'upstream-failed' | 'upstream-cancelled' | 'reused-from-prior-run' | 'conditional-branch-not-taken';
                                      reusedFromRunId?: string }
  | { type: 'run-finished';           runId: string; ts: string;
                                      status: 'SUCCEEDED' | 'FAILED' | 'TIMED_OUT' | 'CANCELLED' };
