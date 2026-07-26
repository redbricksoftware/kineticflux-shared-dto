export declare class RunSnapshotFlowRunDto {
    flowRunId: string;
    flowId: string;
    organizationId: string;
    inputs: unknown;
    timeoutSeconds: number;
    attempt: number;
    maxRetries: number;
}
export declare class RunSnapshotFlowDto {
    flowId: string;
    name: string;
    data: unknown;
}
export declare class RunSnapshotActorContextDto {
    userId: string | null;
    organizationId: string;
}
/**
 * FU#13 — per-run engine limits resolved by svc and shipped to the on-prem
 * agent on its run snapshot. A NAMESPACE, not a flat field: future engine
 * limits join this object rather than sprawling across RunSnapshotDto.
 *
 * Every member is optional, so the DTO stays additive in BOTH skew directions:
 * an older agent ignores the key entirely, and a newer agent tolerates an svc
 * that does not yet populate it (falling back to its own env → compiled
 * default). Values are already clamped by svc; the bounds are restated here so
 * a wire payload outside the accepted range is rejected structurally.
 */
export declare class RunSnapshotLimitsDto {
    schemaValidateTimeoutMs?: number;
}
export declare class RunSnapshotDto {
    flowRun: RunSnapshotFlowRunDto;
    flow: RunSnapshotFlowDto;
    actorContext: RunSnapshotActorContextDto;
    /**
     * FU#13 — optional per-run engine limits. OMITTED (not null) when svc cannot
     * resolve them, so the agent falls through to its own env → default
     * precedence rather than being handed a meaningless value.
     */
    limits?: RunSnapshotLimitsDto;
    resolvedSecrets: Record<string, string>;
}
