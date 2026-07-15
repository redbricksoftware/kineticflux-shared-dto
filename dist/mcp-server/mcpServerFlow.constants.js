/** Per-server MCP tool name: slug-safe, letter-first (matches FlowIoField name discipline). */
export const MCP_TOOL_NAME_REGEX = /^[a-z][a-z0-9_]*$/;
/** Companion tool present on every virtual server for polling async run results. */
export const MCP_GET_RUN_RESULT_TOOL = 'kf_get_run_result';
/** Companion tool that lists the tools exposed on this server (richer than tools/list JSON Schema). */
export const MCP_LIST_FLOWS_TOOL = 'kf_list_flows';
/** Companion tool that lists recent runs attributed to this server. */
export const MCP_LIST_RUNS_TOOL = 'kf_list_runs';
