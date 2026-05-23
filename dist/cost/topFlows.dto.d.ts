export declare class TopFlowItemDTO {
    flowId: string;
    flowName: string | null;
    totalCostCents: string;
    runCount: string;
}
export declare class TopFlowsResponseDTO {
    items: TopFlowItemDTO[];
    from: string;
    to: string;
    limit: number;
}
