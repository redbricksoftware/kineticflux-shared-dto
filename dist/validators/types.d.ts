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
};
export interface SecretRefRow {
    secretRefId: string;
    organizationId: string;
    isActive: boolean;
    vaultPath: string;
}
