export declare const MCP_SERVER_SLUG_REGEX: RegExp;
export declare const MCP_SERVER_RESERVED_SLUGS: readonly ['internal', 'admin', 'api'];
/**
 * Cap for `McpServer.description` and `McpServerFlow.toolDescription`.
 *
 * Both are served to EXTERNAL MCP clients as part of the tool schema, so an
 * unbounded value is storage bloat AND unbounded text landing directly in a
 * third party's LLM context. 1000 matches `Flow.description` — the value
 * `toolDescription` overrides when NULL — so an override can never outgrow the
 * default it replaces.
 *
 * Both columns are `text`, so this is an app-layer tightening only; no schema
 * migration is involved.
 */
export declare const MCP_DESCRIPTION_MAX_LENGTH = 1000;
