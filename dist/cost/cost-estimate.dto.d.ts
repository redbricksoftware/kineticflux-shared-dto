import type { FlowGraph } from '../runs/flow.entity.js';
/**
 * Request-side sanity ceilings for the cost-estimator's numeric maps. They are
 * NOT the estimator's product limits — svc clamps loop iterations to 100_000
 * and warns — they exist so a value that could never describe a real graph is
 * refused as a 400 instead of riding into the cost arithmetic (where it becomes
 * an Infinity/NaN money string or an unbounded simulation loop).
 */
export declare const COST_ESTIMATE_MAX_SAMPLE_CHARS = 1000000000;
export declare const COST_ESTIMATE_MAX_ITERATIONS = 1000000;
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
