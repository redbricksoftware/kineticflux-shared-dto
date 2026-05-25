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
export declare class RunSnapshotDto {
    flowRun: RunSnapshotFlowRunDto;
    flow: RunSnapshotFlowDto;
    actorContext: RunSnapshotActorContextDto;
    resolvedSecrets: Record<string, string>;
}
