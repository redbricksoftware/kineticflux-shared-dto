import { UsageBreakdownDimensionENUM } from '../shared/enums/usageBreakdownDimension.enum.js';
import { UsageSourceENUM } from '../shared/enums/usageSource.enum.js';
export declare class UsageBreakdownItemDTO {
    key: string;
    label: string | null;
    /** LLM cents only — flow-compute charges have no cents figure. */
    totalCostCents: string;
    /** LLM (`usage_events`) row count. Flow-compute rows are counted separately. */
    eventCount: string;
    unknownCostEventCount?: string;
    totalCreditsMicro?: string;
    llmCreditsMicro?: string;
    /** Always '0' on a VENDOR or MODEL breakdown — see `UsageBreakdownResponseDTO.sources`. */
    flowComputeCreditsMicro?: string;
    flowComputeEventCount?: string;
}
export declare class UsageBreakdownResponseDTO {
    items: UsageBreakdownItemDTO[];
    from: string;
    to: string;
    by: UsageBreakdownDimensionENUM;
    /**
     * Which meters this breakdown covers — dimension-dependent, and the reason a
     * caller must not read a zero here as "spent nothing on flow compute".
     *
     * `FLOW_RUN_ID` unions both meters (a flow run has a first-class
     * `flow_compute_events.flow_run_id`). `VENDOR` and `MODEL` are `[LLM]` only:
     * a flow-compute event has no model, so there is nothing to group it under.
     */
    sources?: UsageSourceENUM[];
}
