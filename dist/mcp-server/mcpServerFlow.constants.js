/** Per-server MCP tool name: slug-safe, letter-first (matches FlowIoField name discipline). */
export const MCP_TOOL_NAME_REGEX = /^[a-z][a-z0-9_]*$/;
/** Companion tool present on every virtual server for polling async run results. */
export const MCP_GET_RUN_RESULT_TOOL = 'kf_get_run_result';
