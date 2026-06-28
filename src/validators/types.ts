export type ValidationError =
  // Structural primitives (used by the new validator)
  | { code: 'EDGE_DANGLING_SOURCE'; edgeId: string; nodeId: string }
  | { code: 'EDGE_DANGLING_TARGET'; edgeId: string; nodeId: string }
  | { code: 'DUPLICATE_NODE_ID'; nodeId: string }
  | { code: 'DUPLICATE_EDGE_ID'; edgeId: string }
  | { code: 'CYCLE_DETECTED'; nodeIds: string[] }
  // Component-era node + edge validation
  | { code: 'UNKNOWN_COMPONENT_ID'; nodeId: string; componentId: string }
  | { code: 'UNKNOWN_OUTPUT_HANDLE'; edgeId: string; sourceNodeId: string; sourceHandle: string }
  | { code: 'UNKNOWN_INPUT_HANDLE'; edgeId: string; targetNodeId: string; targetHandle: string }
  | { code: 'INPUT_TYPE_INCOMPATIBLE'; edgeId: string; targetNodeId: string; targetHandle: string }
  | { code: 'HANDLE_TYPE_MISMATCH'; edgeId: string; sourceHandleType: string; targetAccepts: readonly string[] }
  // Component-era input-value validation (NEW in C.5)
  | { code: 'MISSING_REQUIRED_INPUT'; nodeId: string; inputName: string }
  | { code: 'UNKNOWN_INPUT'; nodeId: string; inputName: string }
  | { code: 'INVALID_ENUM_VALUE'; nodeId: string; inputName: string; value: string; allowed: readonly string[] }
  | { code: 'INVALID_TYPE'; nodeId: string; inputName: string; expected: string }
  | { code: 'INVALID_COMPONENT_CONFIG'; nodeId: string; componentId: string; field: string; message: string }
  // Secret-ref binding (KEPT — fieldName renamed to inputName)
  | { code: 'SECRET_REF_NOT_FOUND'; nodeId: string; inputName: string; secretRefId: string }
  | { code: 'SECRET_REF_WRONG_ORG'; nodeId: string; inputName: string; secretRefId: string }
  | { code: 'SECRET_REF_INACTIVE'; nodeId: string; inputName: string; secretRefId: string }
  // SecretRef row exists, but Vault has no data at its vaultPath — drift between
  // Postgres and Vault. Permanent (no retry) until the user re-puts the secret.
  | { code: 'SECRET_VAULT_MISSING'; nodeId: string; inputName: string; secretRefId: string }
  // Template syntax & resolution
  | { code: 'TEMPLATE_PARSE_ERROR';            nodeId: string; inputName: string; message: string; offset: number }
  | { code: 'TEMPLATE_UNKNOWN_NODE_REF';       nodeId: string; inputName: string; referencedNodeId: string }
  | { code: 'TEMPLATE_UNREACHABLE_NODE';       nodeId: string; inputName: string; referencedNodeId: string }
  | { code: 'TEMPLATE_UNKNOWN_PATH';           nodeId: string; inputName: string; referencedNodeId: string; path: string }
  | { code: 'TEMPLATE_DATA_JSON_INVALID';      nodeId: string; inputName: string; message: string }
  // An input carries an inline {{…}} template AND has an incoming edge on the
  // same handle. At run time the edge wins and the template is silently
  // discarded (executor gatherInputsForVertex) — almost always a mistake.
  | { code: 'EDGE_CONFLICTS_WITH_INLINE_TEMPLATE'; nodeId: string; inputName: string; edgeId: string }
  // Runtime-only (emitted via flow_run_vertex_result.error, but typed here for consumer reuse):
  | { code: 'TEMPLATE_PATH_UNRESOLVED';        nodeId: string; inputName: string; referencedNodeId: string; path: string }
  | { code: 'TEMPLATE_OBJECT_IN_STRING';       nodeId: string; inputName: string; referencedNodeId: string; path: string; actualType: string }
  | { code: 'TEMPLATE_JSON_PARSE_AFTER_RESOLVE'; nodeId: string; inputName: string; message: string }
  // $loop virtual variable validation
  | { code: 'TEMPLATE_LOOP_REF_OUTSIDE_BODY';   nodeId: string; inputName: string }
  | { code: 'TEMPLATE_LOOP_PARENT_OVERFLOW';    nodeId: string; inputName: string; parentCount: number; nestingDepth: number }
  | { code: 'TEMPLATE_LOOP_UNKNOWN_FIELD';      nodeId: string; inputName: string; fieldName: string }
  // Runner fail-fast for zero-vertex preparations (bug #12). The FlowRun's
  // flowSnapshot had no nodes — e.g. a Test Run that resolved against an
  // empty version, or a save→queue race. Without this gate the executor
  // SUCCEEDs trivially with no work and the user sees a green "Run ·
  // Succeeded" with no indication that nothing actually ran. Partial-run
  // slice failures (target vertex absent) are surfaced via sliceUpstream's
  // own throw, not via this code.
  | { code: 'EMPTY_GRAPH'; reason: 'SOURCE_EMPTY' }
  // Flow-interface (typed I/O contract) declaration errors
  | { code: 'FLOW_INTERFACE_INVALID_FIELD_NAME'; nodeId: string; fieldName: string }
  | { code: 'FLOW_INTERFACE_DUPLICATE_FIELD'; nodeId: string; fieldName: string }
  | { code: 'FLOW_INTERFACE_ENUM_MISSING_VALUES'; nodeId: string; fieldName: string }
  | { code: 'FLOW_INTERFACE_MULTIPLE_TRIGGERS'; nodeId: string };

export interface SecretRefRow {
  secretRefId: string;
  organizationId: string;
  isActive: boolean;
  vaultPath: string;
}
