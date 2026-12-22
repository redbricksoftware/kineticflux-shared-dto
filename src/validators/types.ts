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
  // Save-time structural check of node.data.errorPolicy (VertexErrorPolicyDTO,
  // component-node.dto.ts). Types + onError enum membership only — range
  // clamping is the ENGINE's job, so an out-of-range number still passes here.
  | { code: 'INVALID_ERROR_POLICY'; nodeId: string; detail: string }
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
  // Runtime-only (emitted via flow_run_vertex_result.error, but typed here for consumer reuse):
  | { code: 'TEMPLATE_PATH_UNRESOLVED';        nodeId: string; inputName: string; referencedNodeId: string; path: string }
  | { code: 'TEMPLATE_OBJECT_IN_STRING';       nodeId: string; inputName: string; referencedNodeId: string; path: string; actualType: string }
  | { code: 'TEMPLATE_JSON_PARSE_AFTER_RESOLVE'; nodeId: string; inputName: string; message: string }
  // Runtime-only (date filter): the `date` filter's zone arg is not a valid IANA zone.
  | { code: 'INVALID_TIMEZONE';                nodeId: string; inputName: string; referencedNodeId: string; zone: string }
  // Runtime-only (date filter): the ref value being formatted is not coercible to a date.
  | { code: 'INVALID_DATE_INPUT';              nodeId: string; inputName: string; referencedNodeId: string; actualType: string }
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
  | { code: 'FLOW_INTERFACE_INVALID_FIELD_TYPE'; nodeId: string; fieldName: string }
  | { code: 'FLOW_INTERFACE_MULTIPLE_TRIGGERS'; nodeId: string }
  // A node id equal to a reserved template ref (`now`). Real ids are system
  // UUIDs; this is save-time defense-in-depth. (date-token spec §3.1)
  | { code: 'RESERVED_NODE_ID'; nodeId: string };

/** Something the author should know about a flow that can still be saved and published. */
export type FlowGraphWarning =
  // No run can ever execute this step: no outcome of the steps before it both starts it
  // and supplies all its required inputs. `inputNames` are the inputs that are never
  // supplied; empty when nothing ever starts the step. See flow-graph/deadSteps.ts.
  | { code: 'STEP_NEVER_RUNS'; nodeId: string; inputNames: string[] };

export interface SecretRefRow {
  secretRefId: string;
  organizationId: string;
  isActive: boolean;
  vaultPath: string;
}
