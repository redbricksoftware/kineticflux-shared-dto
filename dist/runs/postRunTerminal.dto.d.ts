/**
 * The terminal status strings the runner POSTs. 1:1 with `RunStatusENUM`
 * terminal values but typed as a string-union to keep this DTO consumable by
 * the runner without pulling in the broader enum.
 */
export type TerminalStatusString = 'FAILED' | 'SUCCEEDED' | 'TIMED_OUT' | 'CANCELLED';
export declare const TERMINAL_STATUS_VALUES: readonly TerminalStatusString[];
/**
 * Payload for `POST /internal/runs/:flowRunId/terminal`.
 *
 * Posted by the runner immediately after writing the terminal `FlowRun.status`
 * to the DB. Svc validates, cross-checks `organizationId` against the row,
 * and fires the matching event on `KFEventEmitterV2`:
 *   FAILED     → run.failed
 *   SUCCEEDED  → run.completed
 *   TIMED_OUT  → run.timedOut
 *   CANCELLED  → run.cancelled
 *
 * See: meta/docs/superpowers/specs/2026-05-10-runner-terminal-events-bridge-design.md §5
 */
export declare class PostRunTerminalDTO {
    organizationId: string;
    flowId: string;
    flowName?: string | null;
    status: TerminalStatusString;
    errorType?: string | null;
    errorMessage?: string | null;
    finishedAt: string;
    runFinishedSent?: boolean;
}
/**
 * Payload shape that svc-side `@OnEvent` listeners receive when the controller
 * fires one of `run.failed` / `run.completed` / `run.timedOut` / `run.cancelled`.
 *
 * Note: `status` is NOT on the payload — the event NAME encodes it. This
 * matches the existing `RunTerminalEventPayload` interface declared in
 * `svc/src/alerts/eventControllers/runStatus.consumer.ts`.
 */
export interface RunTerminalEventPayload {
    organizationId: string;
    flowId: string;
    flowName?: string | null;
    flowRunId: string;
    errorType?: string | null;
    errorMessage?: string | null;
}
