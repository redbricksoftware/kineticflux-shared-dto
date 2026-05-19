export type ValidationError = {
    code: 'EDGE_DANGLING_SOURCE';
    edgeId: string;
    nodeId: string;
} | {
    code: 'EDGE_DANGLING_TARGET';
    edgeId: string;
    nodeId: string;
} | {
    code: 'DUPLICATE_NODE_ID';
    nodeId: string;
} | {
    code: 'DUPLICATE_EDGE_ID';
    edgeId: string;
} | {
    code: 'CYCLE_DETECTED';
    nodeIds: string[];
} | {
    code: 'UNKNOWN_COMPONENT_ID';
    nodeId: string;
    componentId: string;
} | {
    code: 'UNKNOWN_OUTPUT_HANDLE';
    edgeId: string;
    sourceNodeId: string;
    sourceHandle: string;
} | {
    code: 'UNKNOWN_INPUT_HANDLE';
    edgeId: string;
    targetNodeId: string;
    targetHandle: string;
} | {
    code: 'INPUT_TYPE_INCOMPATIBLE';
    edgeId: string;
    targetNodeId: string;
    targetHandle: string;
} | {
    code: 'HANDLE_TYPE_MISMATCH';
    edgeId: string;
    sourceHandleType: string;
    targetAccepts: readonly string[];
} | {
    code: 'MISSING_REQUIRED_INPUT';
    nodeId: string;
    inputName: string;
} | {
    code: 'UNKNOWN_INPUT';
    nodeId: string;
    inputName: string;
} | {
    code: 'INVALID_ENUM_VALUE';
    nodeId: string;
    inputName: string;
    value: string;
    allowed: readonly string[];
} | {
    code: 'INVALID_TYPE';
    nodeId: string;
    inputName: string;
    expected: string;
} | {
    code: 'INVALID_COMPONENT_CONFIG';
    nodeId: string;
    componentId: string;
    field: string;
    message: string;
} | {
    code: 'SECRET_REF_NOT_FOUND';
    nodeId: string;
    inputName: string;
    secretRefId: string;
} | {
    code: 'SECRET_REF_WRONG_ORG';
    nodeId: string;
    inputName: string;
    secretRefId: string;
} | {
    code: 'SECRET_REF_INACTIVE';
    nodeId: string;
    inputName: string;
    secretRefId: string;
} | {
    code: 'SECRET_VAULT_MISSING';
    nodeId: string;
    inputName: string;
    secretRefId: string;
} | {
    code: 'EMPTY_GRAPH';
    reason: 'SOURCE_EMPTY' | 'SLICE_EMPTY';
    targetVertexId?: string;
};
export interface SecretRefRow {
    secretRefId: string;
    organizationId: string;
    isActive: boolean;
    vaultPath: string;
}
