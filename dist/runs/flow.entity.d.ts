import { type ValidationOptions } from 'class-validator';
import { Relation } from 'typeorm';
import { Organization } from '../auth/organization.entity.js';
import { User } from '../auth/user.entity.js';
import { StandardFields } from '../shared/models/standardField.entity.js';
import { Template } from '../templates/template.entity.js';
import { Agent } from '../agents/agent.entity.js';
/** Free-form config payload carried on a node's `data` (holds `componentId`, input values, etc.). */
export type FlowNodeData = Record<string, unknown>;
/** A vertex as persisted in `FlowVersion.data`. */
export interface FlowNode {
    /** Unique vertex id within the flow graph. */
    id: string;
    /** Node-type discriminator (e.g. `COMPONENT_NODE_TYPE`). */
    type?: string;
    /** Canvas position. Always present in persisted graphs. */
    position: {
        x: number;
        y: number;
    };
    /** Component config payload. */
    data: FlowNodeData;
}
/** A directed connection as persisted in `FlowVersion.data`. */
export interface FlowEdge {
    /** Unique edge id. */
    id: string;
    /** Source vertex id. */
    source: string;
    /** Target vertex id. */
    target: string;
    /** Source output handle name; null/undefined for the default handle. */
    sourceHandle?: string | null;
    /** Target input handle name; null/undefined for the default handle. */
    targetHandle?: string | null;
    /** Edge-type discriminator. */
    type?: string;
    /** Optional edge payload (e.g. `{ kind }` for loop edges). */
    data?: FlowNodeData;
}
/** The persisted flow graph: `{ nodes, edges, viewport }`. */
export interface FlowGraph {
    nodes: FlowNode[];
    edges: FlowEdge[];
    /** Canvas viewport; absent on freshly-created/headless graphs. */
    viewport?: {
        x: number;
        y: number;
        zoom: number;
    };
}
export declare const GRAPH_PAYLOAD_MAX_NODE_DATA_BYTES: number;
export declare function IsBoundedFlowGraph(opts?: ValidationOptions): PropertyDecorator;
export declare class Flow {
    flowId: string;
    organizationId: string;
    organization: Relation<Organization>;
    name: string;
    isActive: boolean;
    autoDiagnoseEnabled: boolean;
    autoDiagnoseCooldownHours: number;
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
    deletedByUserId: string | null;
    deletedByUser: Relation<User> | null;
    standardFields: StandardFields;
    executionTargetAgentId?: string | null;
    executionTargetAgent?: Relation<Agent> | null;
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
    autoDiagnoseEnabled?: boolean;
    autoDiagnoseCooldownHours?: number;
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
