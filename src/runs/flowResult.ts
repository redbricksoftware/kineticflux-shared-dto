/** Result envelope a FlowReturn terminator emits; the worker surfaces it as FlowRun.result. */
export const FLOW_OUTPUTS_KIND = 'FLOW_OUTPUTS' as const;

export interface FlowOutputsResult {
  kind: typeof FLOW_OUTPUTS_KIND;
  outputs: Record<string, unknown>;
}
