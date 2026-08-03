import { Relation } from 'typeorm';
import { Organization } from '../auth/organization.entity.js';
import type { FlowEdge, FlowNode } from '../runs/flow.entity.js';
import { TemplateAttributionENUM } from '../shared/enums/templateAttribution.enum.js';
import { TemplateReviewStatusENUM } from '../shared/enums/templateReviewStatus.enum.js';
import { TemplateScopeENUM } from '../shared/enums/templateScope.enum.js';
import { TemplateStatusENUM } from '../shared/enums/templateStatus.enum.js';
import { Category, CategoryRowDTO } from './category.entity.js';
import { GraphPayloadDTO } from './graphPayload.dto.js';
import type { PendingTemplateMetadata } from './pendingTemplateMetadata.js';
import type { TemplateScanVerdict } from './templateScanVerdict.js';
export declare class Template {
    templateId: string;
    scope: TemplateScopeENUM;
    organizationId: string | null;
    organization: Relation<Organization> | null;
    name: string;
    description: string | null;
    icon: string | null;
    gradient: string | null;
    nodes: FlowNode[];
    edges: FlowEdge[];
    createdBy: string | null;
    updatedBy: string | null;
    status: TemplateStatusENUM;
    deletedDate?: Date;
    aiSummary: string | null;
    aiUsageNotes: string | null;
    publishedByUserId: string | null;
    attribution: TemplateAttributionENUM | null;
    reviewStatus: TemplateReviewStatusENUM | null;
    /** Admin-read-only — never serialized in org-facing responses (spec §9). */
    scanVerdict: TemplateScanVerdict | null;
    sourceFlowId: string | null;
    installCount: number;
    /** Display-only counter; source of truth is template_reports (spec §3). */
    reportCount: number;
    /** Publisher-visible review outcome note (e.g. rejection reason). */
    reviewNote: string | null;
    /** Staged graph for a publisher update awaiting scan/review (plan decision 2). */
    pendingNodes: FlowNode[] | null;
    pendingEdges: FlowEdge[] | null;
    pendingScanVerdict: TemplateScanVerdict | null;
    pendingReviewStatus: TemplateReviewStatusENUM | null;
    /**
     * SVC-SEC-242 — staged METADATA for a publisher update awaiting scan/review,
     * the companion to `pendingNodes`/`pendingEdges` above.
     *
     * Before this existed, only the graph was staged: a `publishUpdate` on a LIVE
     * row wrote the new name/description/icon/gradient/attribution straight onto
     * the live entity, so they hit the cross-org catalog IMMEDIATELY, ahead of
     * the async scan — and if the scan later flagged the update, or a moderator
     * rejected it, only the pending GRAPH columns were cleared, leaving the
     * unreviewed text live. A moderator's only remedy was to suspend the whole
     * template.
     *
     * One jsonb column rather than five nullable scalar ones: this is a staging
     * buffer written and cleared as a unit, never queried by field, and five
     * more nullable columns on `templates` would have to be kept in lockstep at
     * every promote/discard site.
     *
     * Non-null ⇒ an update's metadata is staged. Promoted onto the live columns
     * when the update is approved (scan-clean or moderator approve) and DISCARDED
     * on reject — see `CommunityTemplateReviewService` / `CommunityTemplateScanService`.
     */
    pendingMetadata: PendingTemplateMetadata | null;
    /** When the current live graph cleared scan/review. */
    approvedAt: Date | null;
    categories: Relation<Category[]>;
    lockVersion: number;
    createdAt: Date;
    updatedAt: Date;
}
export declare class BlankedFieldDTO {
    nodeId: string;
    fieldName: string;
}
export declare class CreateTemplateDTO {
    sourceFlowId: string;
    name: string;
    description?: string;
    icon?: string;
    gradient?: string;
    aiSummary?: string;
    aiUsageNotes?: string;
    blankedFields?: BlankedFieldDTO[];
    categoryIds?: string[];
    scope: TemplateScopeENUM;
    organizationId?: string;
}
export declare class UpdateTemplateDTO {
    sourceFlowId?: string;
    graph?: GraphPayloadDTO;
    lockVersion: number;
    name: string;
    description?: string;
    icon?: string;
    gradient?: string;
    aiSummary?: string;
    aiUsageNotes?: string;
    blankedFields?: BlankedFieldDTO[];
    categoryIds?: string[];
}
export declare class PatchTemplateDTO {
    name?: string;
    /**
     * Field-clear semantics — `@ValidateIf((_, v) => v !== null)` lets explicit `null`
     * pass through (clears the column); `@IsOptional()` treats absence as "leave alone".
     */
    description?: string | null;
    icon?: string | null;
    gradient?: string | null;
    aiSummary?: string | null;
    aiUsageNotes?: string | null;
    categoryIds?: string[];
}
export declare class TemplateRowDTO {
    templateId: string;
    scope: TemplateScopeENUM;
    organizationId: string | null;
    name: string;
    description: string | null;
    icon: string | null;
    gradient: string | null;
    aiSummary: string | null;
    aiUsageNotes: string | null;
    status: TemplateStatusENUM;
    categories: CategoryRowDTO[];
    createdBy: string | null;
    createdAt: Date;
    lockVersion: number;
    updatedBy: string | null;
    updatedAt: Date;
}
export declare class TemplateDetailDTO extends TemplateRowDTO {
    nodes: FlowNode[];
    edges: FlowEdge[];
}
export declare class HardDeleteConflictDTO {
    referencingFlowIds: string[];
}
