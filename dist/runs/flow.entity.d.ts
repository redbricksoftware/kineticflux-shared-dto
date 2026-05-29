import { type ValidationOptions } from 'class-validator';
import { Relation } from 'typeorm';
import type { Edge as RFEdge, Node as RFNode, ReactFlowJsonObject } from '@xyflow/react';
import { Organization } from '../auth/organization.entity.js';
import { User } from '../auth/user.entity.js';
import { StandardFields } from '../shared/models/standardField.entity.js';
import { Template } from '../templates/template.entity.js';
export type FlowNodeData = Record<string, unknown>;
export type FlowNode = RFNode<FlowNodeData>;
export type FlowEdge = RFEdge;
export type FlowGraph = ReactFlowJsonObject<FlowNode, FlowEdge>;
export declare const GRAPH_PAYLOAD_MAX_NODE_DATA_BYTES: number;
export declare function IsBoundedFlowGraph(opts?: ValidationOptions): PropertyDecorator;
export declare class Flow {
    flowId: string;
    organizationId: string;
    organization: Relation<Organization>;
    name: string;
    isActive: boolean;
    description: string | null;
    icon: string | null;
    gradient: string | null;
    basedOnTemplateId: string | null;
    basedOnTemplate: Relation<Template> | null;
    publishedVersionId: string | null;
    publishedVersion: Relation<unknown> | null;
    draftVersionId: string | null;
    draftVersion: Relation<unknown> | null;
    isEphemeralTestRun: boolean;
    isLocked: boolean;
    lockedByUserId: string | null;
    lockedByUser: Relation<User> | null;
    lockedAt: Date | null;
    /**
     * Optional per-flow failure-notification recipient.
     *
     * Effective recipient list is:
     *   uniqByLowercase([...org.flowFailureContacts, flow.flowFailureContact].filter(Boolean))
     *
     * Append-not-replace: setting this does NOT silence the org-level list.
     * Email delivery is deferred (Phase 3 of the alerts spec).
     */
    flowFailureContact: string | null;
    webhookUrl: string | null;
    webhookSecretRefId: string | null;
    deletedAt: Date | null;
    deletedByUserId: string | null;
    deletedByUser: Relation<User> | null;
    standardFields: StandardFields;
    executionTargetAgentId?: string | null;
    proServiceQuoteActive: boolean;
}
export declare class CreateFlowDTO {
    name: string;
    description?: string;
    icon?: string;
    gradient?: string;
    data?: FlowGraph;
    basedOnTemplateId?: string;
    flowFailureContact?: string;
}
export declare class UpdateFlowDTO {
    name?: string;
    description?: string | null;
    icon?: string;
    gradient?: string;
    data?: FlowGraph;
    isActive?: boolean;
    flowFailureContact?: string | null;
}
export declare class FlowRowDTO {
    flowId: string;
    organizationId: string;
    name: string;
    description: string | null;
    icon: string | null;
    gradient: string | null;
    isActive: boolean;
    basedOnTemplateId: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
    componentIds: string[];
    flowFailureContact: string | null;
}
