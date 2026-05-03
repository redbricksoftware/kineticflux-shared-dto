export type ValidationError = {
    code: 'UNKNOWN_NODE_TYPE';
    nodeId: string;
    typeId: string;
} | {
    code: 'MISSING_REQUIRED_FIELD';
    nodeId: string;
    fieldName: string;
} | {
    code: 'UNKNOWN_FIELD';
    nodeId: string;
    fieldName: string;
} | {
    code: 'INVALID_FIELD_VALUE';
    nodeId: string;
    fieldName: string;
    expected: string;
} | {
    code: 'SECRET_REF_NOT_FOUND';
    nodeId: string;
    fieldName: string;
    secretRefId: string;
} | {
    code: 'SECRET_REF_WRONG_ORG';
    nodeId: string;
    fieldName: string;
    secretRefId: string;
} | {
    code: 'SECRET_REF_INACTIVE';
    nodeId: string;
    fieldName: string;
    secretRefId: string;
} | {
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
    code: 'INPUT_NOT_HANDLE';
    edgeId: string;
    targetNodeId: string;
    targetHandle: string;
} | {
    code: 'HANDLE_TYPE_MISMATCH';
    edgeId: string;
    sourceHandleType: string;
    targetAccepts: readonly string[];
} | {
    code: 'MIXED_ERA_EDGE';
    edgeId: string;
};
export interface SecretRefRow {
    secretRefId: string;
    organizationId: string;
    isActive: boolean;
    vaultPath: string;
}
