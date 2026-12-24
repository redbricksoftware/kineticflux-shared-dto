import { type ValidationOptions } from 'class-validator';
import { Relation } from 'typeorm';
import { Organization } from '../auth/organization.entity.js';
import { User } from '../auth/user.entity.js';
import { StandardFields } from '../shared/models/standardField.entity.js';
import { Template } from '../templates/template.entity.js';
import { FlowVersion } from './flowVersion.entity.js';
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
export { GRAPH_PAYLOAD_MAX_JSON_BYTES } from '../templates/graphPayload.dto.js';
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
    publishedVersion: Relation<FlowVersion> | null;
    draftVersionId: string | null;
    draftVersion: Relation<FlowVersion> | null;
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
    webhookUrl?: string | null;
    webhookSecretRefId?: string | null;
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
    webhookUrl?: string | null;
    webhookSecretRefId?: string | null;
    /**
     * Optimistic-concurrency token (W9.4 / WEB-BUG-004). The `draftVersionId` —
     * or `publishedVersionId` when the flow has no draft, the same precedence the
     * editor uses to resolve which graph to render — that the client last observed.
     *
     * Checked ONLY when `data` is also present: a graph save is the read-modify-write
     * that can silently clobber a concurrent editor, whereas scalar patches (name,
     * isActive, flowFailureContact) touch fields nobody races over and must never be
     * rejected for a stale graph token. On mismatch svc throws 409 FLOW_VERSION_STALE
     * carrying the current token so the client can reconcile without a second call.
     *
     * OPTIONAL by design (team-lead ruling 2026-08-03): the programmatic callers of
     * FlowService.updateData() — the Assist publish-flow tool, assist-undo, and
     * assist.service — hold a working graph across a conversation and have no token
     * to send. Omitting the field skips the check entirely. Tracked as a follow-up in
     * meta/todo_and_plans/2026-08-03-w94-flow-optimistic-lock-plan.md.
     */
    expectedVersionId?: string;
}
/**
 * Body of the 409 returned when a graph save carries a stale `expectedVersionId`.
 * Carries enough for the client to reconcile without a follow-up GET — critically
 * `currentVersionId`, which both identifies the version to display and is the token
 * the client re-sends if the user chooses to overwrite.
 *
 * NOTE the code is `FLOW_VERSION_STALE`, not `FLOW_VERSION_CONFLICT` — the latter is
 * already thrown by FlowVersionService.createNewVersion() for a (flowId, versionNumber)
 * unique-violation, an unrelated retryable condition. Reusing it would make clients
 * surface a concurrent-editor dialog for a version-number collision.
 */
export declare class FlowVersionConflictDTO {
    code: 'FLOW_VERSION_STALE';
    currentVersionId: string;
    currentVersionNumber: number | null;
    updatedByUserId: string | null;
    updatedAt: Date | null;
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
