/**
 * Admin-scoped flow-compute time-debit POST — the wire contract for
 * `POST /v1/admin/flow-compute` on token-svc, called by svc when a flow run
 * reaches a terminal state.
 *
 * Mirrors PostAdminUsageDTO's shape conventions: admin auth carries no implicit
 * org, so `orgId` travels in the BODY; bigint-domain quantities travel as
 * `@IsNumberString` strings (`no_symbols: true` rejects a leading `-`, which is
 * how "duration must be >= 0" is enforced without a second decorator).
 *
 * Idempotency is keyed on (orgId, idempotencyKey) by token-svc's partial unique
 * index; svc passes the flowRunId so a replayed terminal event — or the sweep
 * racing the live listener — is a no-op rather than a double charge.
 */
export declare class PostAdminFlowComputeDTO {
    orgId: string;
    flowRunId: string;
    durationMs: string;
    occurredAt: string;
    idempotencyKey?: string;
    metadata?: Record<string, unknown>;
}
/** Response of `POST /v1/admin/flow-compute`. */
export declare class FlowComputeEventDTO {
    id: string;
    creditsChargedMicro: string;
    replayed: boolean;
}
