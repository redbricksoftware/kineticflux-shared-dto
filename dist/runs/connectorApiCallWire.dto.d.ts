export interface ConnectorApiCallWireDTO {
    connectorSlug: string;
    method: string;
    endpoint: string;
    statusCode: number;
    occurredAt: string;
    vertexId: string;
    callSeq: number;
}
