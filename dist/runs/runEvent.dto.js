// SSE wire format for per-vertex run events. Stable contract — once flows
// are running in production, changes here ripple to every web client.
export const RUN_EVENT_TYPES = [
    'run-started',
    'vertex-started',
    'vertex-retrying',
    'vertex-built',
    'vertex-failed',
    'vertex-failed-handled',
    'vertex-cancelled',
    'vertex-skipped',
    'loop-iteration-started',
    'loop-iteration-finished',
    'run-finished',
    'log',
    'log_truncated',
    'vertex-content-block',
];
