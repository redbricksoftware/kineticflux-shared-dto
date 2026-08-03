import { TemplateAttributionENUM } from '../shared/enums/templateAttribution.enum.js';
import { TemplateReportReasonENUM, TemplateReportStatusENUM } from '../shared/enums/templateReport.enum.js';
import { TemplateReviewStatusENUM } from '../shared/enums/templateReviewStatus.enum.js';
import { TemplateStatusENUM } from '../shared/enums/templateStatus.enum.js';
import type { FlowEdge, FlowNode } from '../runs/flow.entity.js';
import { CategoryRowDTO } from './category.entity.js';
import { BlankedFieldDTO } from './template.entity.js';
import type { PendingTemplateMetadata } from './pendingTemplateMetadata.js';
import type { TemplateScanVerdict } from './templateScanVerdict.js';
/** Body of POST /organizations/:orgId/templates/community (publish + publish-update). */
export declare class PublishCommunityTemplateDTO {
    sourceFlowId: string;
    name: string;
    description?: string;
    icon?: string;
    gradient?: string;
    blankedFields?: BlankedFieldDTO[];
    categoryIds?: string[];
    attribution: TemplateAttributionENUM;
}
/** Cross-org catalog card. NEVER carries organizationId / publishedByUserId / scanVerdict (spec §5, §9). */
export declare class CommunityTemplateRowDTO {
    templateId: string;
    name: string;
    description: string | null;
    icon: string | null;
    gradient: string | null;
    categories: CategoryRowDTO[];
    /** Org display name when attribution=ORG_NAME; null when ANONYMOUS. */
    attributionLabel: string | null;
    installCount: number;
    thumbsUpCount: number;
    viewerHasThumbsUp: boolean;
    approvedAt: string | null;
    createdAt: string;
}
export declare class CommunityTemplateDetailDTO extends CommunityTemplateRowDTO {
    nodes: FlowNode[];
    edges: FlowEdge[];
}
export declare class CommunityTemplateListResponseDTO {
    items: CommunityTemplateRowDTO[];
    nextCursor: string | null;
}
/** Publisher's own view — sees all statuses + reviewNote (spec §4, §6). */
export declare class MyCommunityTemplateRowDTO {
    templateId: string;
    name: string;
    description: string | null;
    status: TemplateStatusENUM;
    reviewStatus: TemplateReviewStatusENUM;
    pendingReviewStatus: TemplateReviewStatusENUM | null;
    reviewNote: string | null;
    attribution: TemplateAttributionENUM;
    installCount: number;
    reportCount: number;
    thumbsUpCount: number;
    createdAt: string;
    updatedAt: string;
}
export declare class ReportTemplateDTO {
    reason: TemplateReportReasonENUM;
    note?: string;
}
export declare class RejectCommunityTemplateDTO {
    reason: string;
}
export declare class TemplateReportRowDTO {
    reportId: string;
    templateId: string;
    reportedByUserId: string;
    organizationId: string;
    reason: TemplateReportReasonENUM;
    note: string | null;
    status: TemplateReportStatusENUM;
    resolvedByUserId: string | null;
    createdAt: string;
}
/** Admin review queue row — the ONLY DTO that carries scanVerdict / publisher identity. */
export declare class AdminCommunityTemplateRowDTO {
    templateId: string;
    name: string;
    description: string | null;
    organizationId: string;
    organizationName: string;
    publishedByUserId: string;
    attribution: TemplateAttributionENUM;
    reviewStatus: TemplateReviewStatusENUM;
    pendingReviewStatus: TemplateReviewStatusENUM | null;
    scanVerdict: TemplateScanVerdict | null;
    pendingScanVerdict: TemplateScanVerdict | null;
    /**
     * SVC-SEC-242 — the staged name/description/icon/gradient/attribution of an
     * update awaiting review. Admin-only, and REQUIRED here: a moderator cannot
     * make an approve/reject call on text they cannot see, and since the update
     * path no longer publishes metadata ahead of the scan, the top-level `name`
     * and `description` on this row are the CURRENT LIVE ones, not the proposed
     * ones. Null when no update is staged.
     */
    pendingMetadata: PendingTemplateMetadata | null;
    reviewNote: string | null;
    installCount: number;
    reportCount: number;
    openReportOrgCount: number;
    createdAt: string;
    updatedAt: string;
}
