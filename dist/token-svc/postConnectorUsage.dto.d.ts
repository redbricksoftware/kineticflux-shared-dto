export declare class PostConnectorUsageDto {
    orgId: string;
    connectorSlug: string;
    method: string;
    endpoint: string;
    statusCode: number;
    occurredAt: string;
    flowRunId?: string;
    vertexId?: string;
    idempotencyKey?: string;
}
