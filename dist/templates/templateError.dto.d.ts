export declare class TemplateStaleResponseDTO {
    code: 'TEMPLATE_STALE';
    currentLockVersion: number;
    yourLockVersion: number;
    latestUpdatedAt: string;
    lastUpdatedByUserId: string | null;
}
export declare class ZodIssueDTO {
    path: string[];
    message: string;
    code: string;
}
export declare class NodeValidationFailedResponseDTO {
    code: 'NODE_VALIDATION_FAILED';
    nodeId: string;
    fieldName: string | null;
    zodIssues: ZodIssueDTO[];
}
