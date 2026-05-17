export declare class ConnectorInstanceUsageFlowDTO {
    flowId: string;
    flowName: string;
    vertexNames: string[];
}
export declare class ConnectorInstanceUsageDTO {
    connectorInstanceId: string;
    flowCount: number;
    flows: ConnectorInstanceUsageFlowDTO[];
}
