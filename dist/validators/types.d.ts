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
    code: 'INVALID_ERROR_POLICY';
    nodeId: string;
    detail: string;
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
    code: 'TEMPLATE_PARSE_ERROR';
    nodeId: string;
    inputName: string;
    message: string;
    offset: number;
} | {
    code: 'TEMPLATE_UNKNOWN_NODE_REF';
    nodeId: string;
    inputName: string;
    referencedNodeId: string;
} | {
    code: 'TEMPLATE_UNREACHABLE_NODE';
    nodeId: string;
    inputName: string;
    referencedNodeId: string;
} | {
    code: 'TEMPLATE_UNKNOWN_PATH';
    nodeId: string;
    inputName: string;
    referencedNodeId: string;
    path: string;
} | {
    code: 'TEMPLATE_DATA_JSON_INVALID';
    nodeId: string;
    inputName: string;
    message: string;
} | {
    code: 'TEMPLATE_PATH_UNRESOLVED';
    nodeId: string;
    inputName: string;
    referencedNodeId: string;
    path: string;
} | {
    code: 'TEMPLATE_OBJECT_IN_STRING';
    nodeId: string;
    inputName: string;
    referencedNodeId: string;
    path: string;
    actualType: string;
} | {
    code: 'TEMPLATE_JSON_PARSE_AFTER_RESOLVE';
    nodeId: string;
    inputName: string;
    message: string;
} | {
    code: 'INVALID_TIMEZONE';
    nodeId: string;
    inputName: string;
    referencedNodeId: string;
    zone: string;
} | {
    code: 'INVALID_DATE_INPUT';
    nodeId: string;
    inputName: string;
    referencedNodeId: string;
    actualType: string;
} | {
    code: 'TEMPLATE_LOOP_REF_OUTSIDE_BODY';
    nodeId: string;
    inputName: string;
} | {
    code: 'TEMPLATE_LOOP_PARENT_OVERFLOW';
    nodeId: string;
    inputName: string;
    parentCount: number;
    nestingDepth: number;
} | {
    code: 'TEMPLATE_LOOP_UNKNOWN_FIELD';
    nodeId: string;
    inputName: string;
    fieldName: string;
} | {
    code: 'EMPTY_GRAPH';
    reason: 'SOURCE_EMPTY';
} | {
    code: 'FLOW_INTERFACE_INVALID_FIELD_NAME';
    nodeId: string;
    fieldName: string;
} | {
    code: 'FLOW_INTERFACE_DUPLICATE_FIELD';
    nodeId: string;
    fieldName: string;
} | {
    code: 'FLOW_INTERFACE_ENUM_MISSING_VALUES';
    nodeId: string;
    fieldName: string;
} | {
    code: 'FLOW_INTERFACE_INVALID_FIELD_TYPE';
    nodeId: string;
    fieldName: string;
} | {
    code: 'FLOW_INTERFACE_MULTIPLE_TRIGGERS';
    nodeId: string;
} | {
    code: 'RESERVED_NODE_ID';
    nodeId: string;
};
/** Something the author should know about a flow that can still be saved and published. */
export type FlowGraphWarning = {
    code: 'STEP_NEVER_RUNS';
    nodeId: string;
    inputNames: string[];
};
export interface SecretRefRow {
    secretRefId: string;
    organizationId: string;
    isActive: boolean;
    vaultPath: string;
}
