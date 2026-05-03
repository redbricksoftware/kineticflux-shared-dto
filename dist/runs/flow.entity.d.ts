import { Relation } from 'typeorm';
import type { Edge as RFEdge, Node as RFNode, ReactFlowJsonObject } from '@xyflow/react';
import { Organization } from '../auth/organization.entity';
import { StandardFields } from '../shared/models/standardField.entity';
import { Template } from '../templates/template.entity';
export type FlowNodeData = Record<string, unknown>;
export type FlowNode = RFNode<FlowNodeData>;
export type FlowEdge = RFEdge;
export type FlowGraph = ReactFlowJsonObject<FlowNode, FlowEdge>;
export declare class Flow {
    flowId: string;
    organizationId: string;
    organization: Relation<Organization>;
    name: string;
    data: FlowGraph;
    isActive: boolean;
    description: string | null;
    basedOnTemplateId: string | null;
    basedOnTemplate: Relation<Template> | null;
    standardFields: StandardFields;
}
export declare class CreateFlowDTO {
    name: string;
    description?: string;
    data?: FlowGraph;
    basedOnTemplateId?: string;
}
export declare class UpdateFlowDTO {
    name?: string;
    description?: string | null;
    data?: FlowGraph;
    isActive?: boolean;
}
export declare class FlowRowDTO {
    flowId: string;
    organizationId: string;
    name: string;
    description: string | null;
    isActive: boolean;
    basedOnTemplateId: string | null;
    createdBy: string | null;
    createdAt: Date;
    updatedBy: string | null;
    updatedAt: Date;
}
