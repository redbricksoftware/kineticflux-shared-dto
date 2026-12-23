import { UsageSourceENUM } from '../shared/enums/usageSource.enum.js';
export declare class TopFlowItemDTO {
    flowId: string;
    flowName: string | null;
    /** LLM cents only — flow-compute charges have no cents figure. */
    totalCostCents: string;
    /**
     * Distinct flow runs contributing to this row. Counts a run once even when it
     * charged both meters, so it stays a run count rather than an event count.
     */
    runCount: string;
    unknownCostEventCount?: string;
    totalCreditsMicro?: string;
    llmCreditsMicro?: string;
    flowComputeCreditsMicro?: string;
}
export declare class TopFlowsResponseDTO {
    items: TopFlowItemDTO[];
    from: string;
    to: string;
    limit: number;
    /**
     * Which meters the underlying flow-run aggregation covered. Both, since a
     * flow run is the one dimension `flow_compute_events` can be grouped by.
     */
    sources?: UsageSourceENUM[];
}
