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
    basedOnTemplateId: string | null;
    basedOnTemplate: Relation<Template> | null;
    standardFields: StandardFields;
}
export declare class CreateFlowDTO {
    /**
     * Optional in the wire body. The org-scoped POST route
     * `/organizations/:orgId/flows` derives organizationId from the path; this
     * field exists for backwards-compat callers that send it explicitly. When
     * present, the controller asserts it matches the path orgId (400 on mismatch).
     */
    organizationId?: string;
    name: string;
    data?: FlowGraph;
    basedOnTemplateId?: string;
}
export declare class UpdateFlowDTO {
    name?: string;
    data?: FlowGraph;
    isActive?: boolean;
}
