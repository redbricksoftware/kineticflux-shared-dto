import type { FlowGraph } from '../runs/flow.entity';
export declare class CostEstimateRequestDTO {
    flowData: FlowGraph;
    sampleSizesByVertexId: Record<string, number>;
}
export declare class CostEstimateVertexDTO {
    vertexId: string;
    componentName: string;
    lowUsd: string;
    expectedUsd: string;
    highUsd: string;
    resolvedModelId: string | null;
    notes?: string;
}
export declare class CostEstimateTotalsDTO {
    lowUsd: string;
    expectedUsd: string;
    highUsd: string;
}
export declare class CostEstimateResponseDTO {
    perVertex: CostEstimateVertexDTO[];
    total: CostEstimateTotalsDTO;
    warnings: string[];
}
export declare class CostEstimateSampleSizesDTO {
    sampleSizesByVertexId: Record<string, number>;
    sourcedFromRunId: string | null;
}
