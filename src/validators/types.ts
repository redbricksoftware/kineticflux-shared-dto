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
  // Runner fail-fast for zero-vertex preparations. Either the FlowRun's
  // flowSnapshot had no nodes at all (bug #12 — e.g. a Test Run resolved
  // against an empty version) OR the partial-run slice for `targetVertexId`
  // produced zero vertices. Either way, the executor would otherwise SUCCEED
  // trivially with no work; the assertion turns that into a deterministic
  // FAILED run with a clear cause.
  | { code: 'EMPTY_GRAPH'; reason: 'SOURCE_EMPTY' | 'SLICE_EMPTY'; targetVertexId?: string };

export interface SecretRefRow {
  secretRefId: string;
  organizationId: string;
  isActive: boolean;
  vaultPath: string;
}
