/** Result envelope a FlowReturn terminator emits; the worker surfaces it as FlowRun.result. */
export declare const FLOW_OUTPUTS_KIND: "FLOW_OUTPUTS";
export interface FlowOutputsResult {
    kind: typeof FLOW_OUTPUTS_KIND;
    outputs: Record<string, unknown>;
}
