/** Per-server MCP tool name: slug-safe, letter-first (matches FlowIoField name discipline). */
export declare const MCP_TOOL_NAME_REGEX: RegExp;
/** Companion tool present on every virtual server for polling async run results. */
export declare const MCP_GET_RUN_RESULT_TOOL = "kf_get_run_result";
/** Companion tool that lists the tools exposed on this server (richer than tools/list JSON Schema). */
export declare const MCP_LIST_FLOWS_TOOL = "kf_list_flows";
/** Companion tool that lists recent runs attributed to this server. */
export declare const MCP_LIST_RUNS_TOOL = "kf_list_runs";
/**
 * Why a flow cannot be exposed as an MCP tool. ONE vocabulary shared by the
 * eligibility read (`GET /:id/eligible-flows`), the 422 thrown when an INCLUDE
 * assignment is attempted, and the toolset builder's omission path — so a flow
 * can never be reported eligible and then silently dropped from `tools/list`.
 *
 * - `NOT_PUBLISHED`     — the flow has no published version.
 * - `NOT_CALLABLE`      — the published version's interface has no FlowInputTrigger.
 * - `SCHEMA_UNDERIVABLE`— the published interface is callable but its declared
 *   inputs cannot be turned into a JSON Schema (e.g. a field `type` that fell
 *   out of the flow I/O vocabulary, or an ENUM field with no `enumValues`).
 *   Advertising such a flow would mean advertising an untruthful schema.
 * - `FLOW_DISABLED`     — the flow is switched off, so every run of it is refused. It comes back when
 *   the flow is switched on again.
 */
export declare const MCP_FLOW_INELIGIBILITY_REASONS: readonly ['NOT_PUBLISHED', 'NOT_CALLABLE', 'SCHEMA_UNDERIVABLE', 'FLOW_DISABLED'];
export type McpFlowIneligibilityReason = (typeof MCP_FLOW_INELIGIBILITY_REASONS)[number];
