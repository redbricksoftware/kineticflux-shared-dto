import { UsageSourceENUM } from '../shared/enums/usageSource.enum.js';
export declare class DailyUsageRollupDTO {
    date: string;
    /**
     * LLM cents only — `flow_compute_events` carries no cents figure at all.
     * Retained through the credit transition; the credit fields below are the
     * ones that cover both meters.
     */
    totalCostCents: string;
    /** LLM (`usage_events`) row count. Flow-compute rows are counted separately. */
    eventCount: string;
    unknownCostEventCount?: string;
    totalCreditsMicro?: string;
    llmCreditsMicro?: string;
    flowComputeCreditsMicro?: string;
    flowComputeEventCount?: string;
}
export declare class DailyUsageRollupResponseDTO {
    items: DailyUsageRollupDTO[];
    from: string;
    to: string;
    /**
     * Which meters this series covers. The daily series unions both, so a day
     * carrying only flow-compute charges still yields a row — before the union it
     * was invisible, which is what made a flow-compute-only org read as "$0.00".
     */
    sources?: UsageSourceENUM[];
}
