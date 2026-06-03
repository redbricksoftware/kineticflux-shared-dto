import { Relation } from 'typeorm';
import { Organization } from '../auth/organization.entity.js';
import type { FlowEdge, FlowNode } from '../runs/flow.entity.js';
import { TemplateScopeENUM } from '../shared/enums/templateScope.enum.js';
import { TemplateStatusENUM } from '../shared/enums/templateStatus.enum.js';
import { Category, CategoryRowDTO } from './category.entity.js';
import { GraphPayloadDTO } from './graphPayload.dto.js';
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
