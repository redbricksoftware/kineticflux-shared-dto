import { Relation } from 'typeorm';
import { Organization } from '../auth/organization.entity.js';
import type { FlowEdge, FlowNode } from '../runs/flow.entity.js';
import { TemplateAttributionENUM } from '../shared/enums/templateAttribution.enum.js';
import { TemplateReviewStatusENUM } from '../shared/enums/templateReviewStatus.enum.js';
import { TemplateScopeENUM } from '../shared/enums/templateScope.enum.js';
import { TemplateStatusENUM } from '../shared/enums/templateStatus.enum.js';
import { Category, CategoryRowDTO } from './category.entity.js';
import { GraphPayloadDTO } from './graphPayload.dto.js';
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
