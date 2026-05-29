import type { FlowGraph } from '../runs/flow.entity.js';
export declare class CostEstimateRequestDTO {
    flowData: FlowGraph;
    sampleSizesByVertexId: Record<string, number>;
    iterationsByLoopVertexId?: Record<string, number>;
    expectedIterationsByAgentVertexId?: Record<string, number>;
}
export declare class CostEstimateVertexDTO {
    vertexId: string;
    componentName: string;
    lowUsd: string;
    expectedUsd: string;
    highUsd: string;
    resolvedModelId: string | null;
    notes?: string;
    llmVendor?: string | null;
    inputTokens?: string | null;
    outputTokens?: string | null;
    agentExpectedIterations?: number | null;
    agentMaxIterations?: number | null;
    loopIterationsUsed?: number | null;
    loopIterationsSource?: 'override' | 'sample' | 'default' | null;
    cacheableInputTokens?: string | null;
    freshInputTokens?: string | null;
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
    sampleArrayLengthsByLoopVertexId: Record<string, number>;
}
