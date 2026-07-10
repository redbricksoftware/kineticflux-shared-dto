/**
 * Machine verdict recorded by the community-template scan pipeline.
 * SECURITY: findings may quote the flagged sensitive strings — this object is
 * admin-read-only and must NEVER be serialized into org-facing responses
 * (spec 2026-07-04-community-templates-design.md §9).
 */
export interface TemplateScanFinding {
    /** Stable machine code, e.g. 'secret_shaped_value', 'credential_in_url', 'private_target', 'pii_email', 'llm_flag', 'llm_unavailable', 'llm_unparseable', 'scan_error'. */
    code: string;
    nodeId?: string;
    field?: string;
    detail: string;
}
export interface TemplateScanVerdict {
    scannerVersion: number;
    /** ISO-8601 timestamp. */
    scannedAt: string;
    findings: TemplateScanFinding[];
    llm: 'CLEAN' | 'FLAGGED' | 'UNAVAILABLE' | 'ERROR';
}
