var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsEmail, IsIn, IsObject, IsOptional, IsString, IsUUID, MaxLength, Validate, ValidateIf, ValidatorConstraint, } from 'class-validator';
import { GRAPH_PAYLOAD_MAX_EDGES, GRAPH_PAYLOAD_MAX_JSON_BYTES, GRAPH_PAYLOAD_MAX_NODES } from '../templates/graphPayload.dto.js';
import { MaxJsonSize } from '../shared/validators/maxJsonSize.validator.js';
import { IsPublicUrl } from '../validators/isPublicUrl.validator.js';
import { MAX_VERTEX_SAMPLES, MAX_VERTEX_SAMPLE_BYTES, VERTEX_SAMPLE_OUTPUTS_KEY, VertexSampleSourceENUM, } from '../components/component-sample.dto.js';
import { Column, Entity, Index, JoinColumn, ManyToOne, } from 'typeorm';
import { Organization } from '../auth/organization.entity.js';
import { User } from '../auth/user.entity.js';
import { PrimaryUuidV7Column } from '../shared/decorators/index.js';
import { StandardFields } from '../shared/models/standardField.entity.js';
import { Template } from '../templates/template.entity.js';
import { FlowVersion } from './flowVersion.entity.js';
import { Agent } from '../agents/agent.entity.js';
// Per-node serialized-data ceiling. A node's `data` blob holds component config;
// a single node should never carry hundreds of KB. Bounds the cost of a graph that
// stays under node/edge counts but smuggles a huge payload in one node.
export const GRAPH_PAYLOAD_MAX_NODE_DATA_BYTES = 256 * 1024;
// Whole-graph serialized-JSON ceiling for the `data` field on flow create/update.
// Deliberately aligned to svc's GLOBAL_JSON_BODY_LIMIT ('1mb'): flow routes are NOT
// in svc's WEBHOOK_INGRESS_PREFIXES, so the global 1 MB express body parser rejects
// (413) any larger body BEFORE class-validator ever runs. A larger cap here would be
// dead — unreachable and misleading — and would silently widen the effective graph
// ceiling if the global body limit were ever raised. Keep this at the global limit.
// (The theoretical per-node ceiling of 256 KB × 500 nodes is ~128 MB, but the global
// 1 MB parser is the real gate; this annotation must not claim more headroom than that.)
//
// The value now lives in the shared `graphPayload.dto` leaf so flow `data` and
// template `graph` stay in lockstep off one source of truth (a value import back
// into this decorated entity would form a runtime cycle); re-exported here so the
// existing `from '../runs/flow.entity.js'` import surface is unchanged.
export { GRAPH_PAYLOAD_MAX_JSON_BYTES } from '../templates/graphPayload.dto.js';
/**
 * Structural + cap check for a node's reserved `__sampleOutputs` array.
 * Defense against non-UI writers (Assist, API clients) — the web editor
 * enforces the same limits at edit time. Returns false on any violation.
 */
function vertexSamplesAreValid(value) {
    if (value === undefined)
        return true;
    if (!Array.isArray(value))
        return false;
    if (value.length > MAX_VERTEX_SAMPLES)
        return false;
    const allowedSources = new Set(Object.values(VertexSampleSourceENUM));
    for (const entry of value) {
        if (entry === null || typeof entry !== 'object' || Array.isArray(entry))
            return false;
        const e = entry;
        if (typeof e.label !== 'string' || e.label.length === 0)
            return false;
        if (typeof e.source !== 'string' || !allowedSources.has(e.source))
            return false;
        if (e.outputName !== undefined && typeof e.outputName !== 'string')
            return false;
        let serialized;
        try {
            serialized = JSON.stringify(entry);
        }
        catch {
            return false;
        }
        if (typeof serialized !== 'string')
            return false;
        if (Buffer.byteLength(serialized, 'utf8') > MAX_VERTEX_SAMPLE_BYTES)
            return false;
    }
    return true;
}
let IsBoundedFlowGraphConstraint = class IsBoundedFlowGraphConstraint {
    validate(value) {
        if (value === null || value === undefined)
            return true;
        if (typeof value !== 'object' || Array.isArray(value))
            return false;
        const v = value;
        // A present graph MUST carry both `nodes` and `edges` as arrays — neither is
        // optional. svc's enforceSizeLimits() reads `data.nodes.length` /
        // `data.edges.length` unconditionally, so a graph missing either (e.g. `{}`,
        // or a non-array) would dereference undefined and TypeError into an HTTP 500.
        // Rejecting here turns that into a clean 422 at the DTO boundary.
        if (!Array.isArray(v.nodes))
            return false;
        if (!Array.isArray(v.edges))
            return false;
        if (v.nodes.length > GRAPH_PAYLOAD_MAX_NODES)
            return false;
        for (const node of v.nodes) {
            // Basic shape: each node must be an object carrying a string id.
            if (node === null || typeof node !== 'object' || Array.isArray(node))
                return false;
            const id = node.id;
            if (typeof id !== 'string' || id.length === 0)
                return false;
            // Per-node payload size guard.
            const data = node.data;
            if (data !== undefined) {
                let serialized;
                try {
                    serialized = JSON.stringify(data);
                }
                catch {
                    return false;
                }
                if (typeof serialized !== 'string')
                    return false;
                if (Buffer.byteLength(serialized, 'utf8') > GRAPH_PAYLOAD_MAX_NODE_DATA_BYTES)
                    return false;
                // Only a PLAIN object `data` can carry the reserved `__sampleOutputs`
                // array; null / arrays / primitives cannot. Indexing a non-object with
                // the key (e.g. `null[VERTEX_SAMPLE_OUTPUTS_KEY]`) throws a TypeError,
                // and class-validator invokes validate() WITHOUT a try/catch, so the
                // throw escapes uncaught and svc's ValidationPipe returns a 500 instead
                // of a clean 422 — the exact crash this validator exists to prevent.
                // Gate ONLY the sample-outputs arm on the plain-object shape (same idiom
                // as the node/edge/sample checks above); the byte-size cap above still
                // applies to every defined `data` regardless of shape.
                if (data !== null && typeof data === 'object' && !Array.isArray(data)) {
                    const samples = data[VERTEX_SAMPLE_OUTPUTS_KEY];
                    if (!vertexSamplesAreValid(samples))
                        return false;
                }
            }
        }
        if (v.edges.length > GRAPH_PAYLOAD_MAX_EDGES)
            return false;
        // Build the set of node ids from the (validated) nodes array.
        const nodeIds = new Set();
        for (const node of v.nodes) {
            const id = node.id;
            if (typeof id === 'string' && id.length > 0)
                nodeIds.add(id);
        }
        for (const edge of v.edges) {
            if (edge === null || typeof edge !== 'object' || Array.isArray(edge))
                return false;
            const e = edge;
            // Each edge must have a non-empty string id.
            if (typeof e.id !== 'string' || e.id.length === 0)
                return false;
            // source and target must be non-empty strings.
            if (typeof e.source !== 'string' || e.source.length === 0)
                return false;
            if (typeof e.target !== 'string' || e.target.length === 0)
                return false;
            // Both endpoints must reference existing node ids (no dangling edges).
            if (!nodeIds.has(e.source))
                return false;
            if (!nodeIds.has(e.target))
                return false;
        }
        return true;
    }
    defaultMessage() {
        return `data must be { nodes: array (required, <= ${GRAPH_PAYLOAD_MAX_NODES}, each with a string id, <= ${GRAPH_PAYLOAD_MAX_NODE_DATA_BYTES}-byte data, and at most ${MAX_VERTEX_SAMPLES} well-formed ${VERTEX_SAMPLE_OUTPUTS_KEY} entries of <= ${MAX_VERTEX_SAMPLE_BYTES} bytes each), edges: array (required, <= ${GRAPH_PAYLOAD_MAX_EDGES}, each edge must have non-empty id/source/target referencing node ids) }`;
    }
};
IsBoundedFlowGraphConstraint = __decorate([
    ValidatorConstraint({ name: 'IsBoundedFlowGraph', async: false })
], IsBoundedFlowGraphConstraint);
export function IsBoundedFlowGraph(opts) {
    return Validate(IsBoundedFlowGraphConstraint, opts);
}
// M6: the ephemeral-cleanup index is created as a PARTIAL index in the migration
// — idx_flow_ephemeral_created ON flows ("createdDate") WHERE "isEphemeralTestRun".
// Leading with a low-cardinality boolean wastes the index on the dominant
// non-ephemeral rows; the partial form indexes only the handful of ephemeral
// test-run flows the cleanup job actually scans. The main org-scoped list query
// (WHERE organizationId = ? AND deletedDate IS NULL ORDER BY createdDate DESC) also
// gets a partial index in the migration:
//   idx_flows_org_created_active ON flows (organizationId, "createdDate")
//   WHERE "deletedDate" IS NULL.  (repointed deletedAt → deletedDate in N3.)
let Flow = class Flow {
    flowId;
    organizationId;
    organization;
    name;
    isActive;
    autoDiagnoseEnabled;
    autoDiagnoseCooldownHours;
    description;
    icon;
    gradient;
    basedOnTemplateId;
    basedOnTemplate;
    // ─── Version pointers ────────────────────────────────────────────────────
    publishedVersionId;
    // Circular flow ↔ flowVersion ref: `() => FlowVersion` is called lazily by
    // TypeORM at metadata-build time, after both modules finish evaluating.
    // `Relation<FlowVersion>` (not `<unknown>`) is exactly the ESM-circular seam
    // `Relation<T>` exists for — the type reference is erased at runtime, so no
    // boot-time cycle; it lets consumers read `.data` without an `as FlowVersion` cast.
    publishedVersion;
    draftVersionId;
    draftVersion;
    // ─── Ephemeral test-run flag ─────────────────────────────────────────────
    isEphemeralTestRun;
    // ─── Lock fields ─────────────────────────────────────────────────────────
    isLocked;
    lockedByUserId;
    lockedByUser;
    lockedAt;
    /**
     * Optional per-flow failure-notification recipient.
     *
     * Effective recipient list is:
     *   uniqByLowercase([...org.flowFailureContacts, flow.flowFailureContact].filter(Boolean))
     *
     * Append-not-replace: setting this does NOT silence the org-level list.
     * Email delivery is deferred (Phase 3 of the alerts spec).
     */
    flowFailureContact;
    webhookUrl;
    webhookSecretRefId;
    // ─── Soft-delete fields ─────────────────────────────────────────────────
    // N3: soft-delete is StandardFields.deletedDate (a @DeleteDateColumn) — the
    // single soft-delete convention. The bespoke `deletedAt` column was dropped
    // (migration 1780235870000) in favour of deletedDate, so TypeORM's softDelete/
    // restore + automatic `WHERE deletedDate IS NULL` filtering apply. We KEEP a
    // dedicated `deletedByUserId` because StandardFields has no deleter identity
    // (modifiedByUser is "last editor", not "who deleted").
    deletedByUserId;
    deletedByUser;
    // ─── Standard audit fields ───────────────────────────────────────────────
    standardFields;
    executionTargetAgentId;
    // DTO-ARCH-010: the physical schema already has FK_flows_agent FOREIGN KEY
    // (executionTargetAgentId) REFERENCES agents(agentId) ON DELETE RESTRICT
    // (svc InitialSchema) — this relation was missing from the entity, so
    // schema-diff tooling would have proposed DROPPING that live constraint,
    // and relation-aware code (eager joins, the dependency-graph reconciler)
    // couldn't see the flow->agent dependency. Reuses the existing column via
    // @JoinColumn; no new column, no migration needed.
    executionTargetAgent;
    proServiceQuoteActive;
};
__decorate([
    ApiProperty({ description: 'Unique flow identifier', example: '6f2c7e1a-7b1d-4e1d-9f2e-2a8b1c4d6e10', type: String, format: 'uuid' }),
    PrimaryUuidV7Column(),
    __metadata("design:type", String)
], Flow.prototype, "flowId", void 0);
__decorate([
    ApiProperty({ description: 'Owning organization id', example: '11111111-1111-1111-1111-111111111111', type: String, format: 'uuid' }),
    Index(),
    Column({ type: 'uuid', nullable: false }),
    __metadata("design:type", String)
], Flow.prototype, "organizationId", void 0);
__decorate([
    ApiProperty({ description: 'Owning organization (relation)', type: () => Organization }),
    ManyToOne(() => Organization, { nullable: false }),
    JoinColumn({ name: 'organizationId', referencedColumnName: 'organizationId' }),
    __metadata("design:type", Object)
], Flow.prototype, "organization", void 0);
__decorate([
    ApiProperty({ description: 'Human-readable flow name', example: 'New Lead Onboarding', type: String }),
    Column({ nullable: false }),
    __metadata("design:type", String)
], Flow.prototype, "name", void 0);
__decorate([
    ApiProperty({ description: 'Whether the flow may be triggered', example: true, type: Boolean }),
    Column({ type: 'boolean', default: true }),
    __metadata("design:type", Boolean)
], Flow.prototype, "isActive", void 0);
__decorate([
    ApiProperty({ description: 'When true, a failed/timed-out run triggers an automatic Assist diagnosis (flux-credit billed, cooldown + same-error limited). Off by default.', example: false }),
    Column({ type: 'boolean', default: false }),
    __metadata("design:type", Boolean)
], Flow.prototype, "autoDiagnoseEnabled", void 0);
__decorate([
    ApiProperty({ description: 'Minimum hours between automatic diagnoses for this flow. Allowed: 1, 6, 24.', example: 1 }),
    Column({ type: 'int', default: 1 }),
    __metadata("design:type", Number)
], Flow.prototype, "autoDiagnoseCooldownHours", void 0);
__decorate([
    ApiProperty({ description: 'Optional flow description', example: 'Routes new leads from form intake to CRM and Slack.', type: String, nullable: true }),
    Column({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], Flow.prototype, "description", void 0);
__decorate([
    ApiProperty({ description: 'Lucide icon name (e.g. "Workflow", "Mail")', example: 'Workflow', type: String, nullable: true }),
    Column({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], Flow.prototype, "icon", void 0);
__decorate([
    ApiProperty({ description: 'Gradient index string from gradients.ts', example: '5', type: String, nullable: true }),
    Column({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], Flow.prototype, "gradient", void 0);
__decorate([
    ApiProperty({ description: 'Source template id this flow was cloned from (lineage); null if authored from scratch', example: null, type: String, format: 'uuid', nullable: true }),
    Index(),
    Column({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], Flow.prototype, "basedOnTemplateId", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Source template (relation); null if authored from scratch', type: () => Template, nullable: true }),
    ManyToOne(() => Template, { nullable: true, onDelete: 'SET NULL' }),
    JoinColumn({ name: 'basedOnTemplateId', referencedColumnName: 'templateId' }),
    __metadata("design:type", Object)
], Flow.prototype, "basedOnTemplate", void 0);
__decorate([
    ApiProperty({ description: 'Currently published FlowVersion id; null until first publish', example: null, type: String, format: 'uuid', nullable: true }),
    Column({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], Flow.prototype, "publishedVersionId", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Currently published FlowVersion (relation); null until first publish', type: () => FlowVersion, nullable: true }),
    ManyToOne(() => FlowVersion, { nullable: true, onDelete: 'SET NULL' }),
    JoinColumn({ name: 'publishedVersionId', referencedColumnName: 'flowVersionId' }),
    __metadata("design:type", Object)
], Flow.prototype, "publishedVersion", void 0);
__decorate([
    ApiProperty({ description: 'Working draft FlowVersion id; null when no edits since last publish', example: null, type: String, format: 'uuid', nullable: true }),
    Column({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], Flow.prototype, "draftVersionId", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Working draft FlowVersion (relation); null when no edits since last publish', type: () => FlowVersion, nullable: true }),
    ManyToOne(() => FlowVersion, { nullable: true, onDelete: 'SET NULL' }),
    JoinColumn({ name: 'draftVersionId', referencedColumnName: 'flowVersionId' }),
    __metadata("design:type", Object)
], Flow.prototype, "draftVersion", void 0);
__decorate([
    ApiProperty({ description: 'True when this flow was scaffolded as a temporary test-run target for a template edit session; purged by a scheduled cleanup job.', example: false, type: Boolean }),
    Column({ type: 'boolean', nullable: false, default: false }),
    __metadata("design:type", Boolean)
], Flow.prototype, "isEphemeralTestRun", void 0);
__decorate([
    ApiProperty({ description: 'Whether the flow is currently locked for editing by another user', example: false, type: Boolean }),
    Column({ type: 'boolean', default: false }),
    __metadata("design:type", Boolean)
], Flow.prototype, "isLocked", void 0);
__decorate([
    ApiProperty({ description: 'User id holding the editor lock; null when unlocked', example: null, type: String, format: 'uuid', nullable: true }),
    Column({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], Flow.prototype, "lockedByUserId", void 0);
__decorate([
    ApiPropertyOptional({ description: 'User holding the editor lock (relation)', type: () => User, nullable: true }),
    ManyToOne(() => User, { nullable: true, onDelete: 'SET NULL' }),
    JoinColumn({ name: 'lockedByUserId', referencedColumnName: 'userId' }),
    __metadata("design:type", Object)
], Flow.prototype, "lockedByUser", void 0);
__decorate([
    ApiProperty({ description: 'When the editor lock was acquired', example: null, type: String, format: 'date-time', nullable: true }),
    Column({ type: 'timestamptz', nullable: true }),
    __metadata("design:type", Object)
], Flow.prototype, "lockedAt", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Optional email notified IN ADDITION to the org-level list when this flow fails. Null = none.',
        example: 'flow-owner@acme.com',
        type: String,
        nullable: true,
    }),
    Column({ type: 'varchar', length: 255, nullable: true }),
    __metadata("design:type", Object)
], Flow.prototype, "flowFailureContact", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Outbound webhook URL — POST on terminal run status. Null = no webhook.',
        example: 'https://example.com/webhook',
        type: String,
        nullable: true,
    }),
    Column({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], Flow.prototype, "webhookUrl", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'SecretRef id for HMAC signing of outbound webhook payloads. Null = unsigned.',
        example: null,
        type: String,
        format: 'uuid',
        nullable: true,
    }),
    Column({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], Flow.prototype, "webhookSecretRefId", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'User who deleted this flow; null if active',
        example: null,
        type: String,
        format: 'uuid',
        nullable: true,
    }),
    Column({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], Flow.prototype, "deletedByUserId", void 0);
__decorate([
    ApiPropertyOptional({ description: 'User who deleted this flow (relation)', type: () => User, nullable: true }),
    ManyToOne(() => User, { nullable: true, onDelete: 'SET NULL' }),
    JoinColumn({ name: 'deletedByUserId', referencedColumnName: 'userId' }),
    __metadata("design:type", Object)
], Flow.prototype, "deletedByUser", void 0);
__decorate([
    ApiProperty({ description: 'Standard audit fields (createdDate, updatedDate, createdBy, updatedBy)', type: () => StandardFields }),
    Column(() => StandardFields, { prefix: false }),
    __metadata("design:type", StandardFields)
], Flow.prototype, "standardFields", void 0);
__decorate([
    Column({ type: 'uuid', nullable: true }),
    Index(),
    ApiPropertyOptional({ description: 'NULL = run in cloud. Non-NULL = run on the named agent.' }),
    __metadata("design:type", Object)
], Flow.prototype, "executionTargetAgentId", void 0);
__decorate([
    ApiPropertyOptional({ description: 'On-prem agent this flow is pinned to run on (relation); null when run in cloud.', type: () => Agent, nullable: true }),
    ManyToOne(() => Agent, { nullable: true, onDelete: 'RESTRICT' }),
    JoinColumn({ name: 'executionTargetAgentId' }),
    __metadata("design:type", Object)
], Flow.prototype, "executionTargetAgent", void 0);
__decorate([
    ApiProperty({ description: 'True when there is an active open/in-progress pro-service quote for this flow', example: false, type: Boolean }),
    Column({ type: 'boolean', default: false, nullable: false }),
    __metadata("design:type", Boolean)
], Flow.prototype, "proServiceQuoteActive", void 0);
Flow = __decorate([
    Entity('flows')
], Flow);
export { Flow };
export class CreateFlowDTO {
    name;
    description;
    icon;
    gradient;
    data;
    basedOnTemplateId;
    flowFailureContact;
    webhookUrl;
    webhookSecretRefId;
}
__decorate([
    ApiProperty({ description: 'Human-readable flow name', example: 'New Lead Onboarding', type: String }),
    IsString(),
    MaxLength(255),
    __metadata("design:type", String)
], CreateFlowDTO.prototype, "name", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Optional flow description', example: 'Routes new leads from form intake to CRM and Slack.', type: String }),
    IsString(),
    IsOptional(),
    MaxLength(1000),
    __metadata("design:type", String)
], CreateFlowDTO.prototype, "description", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Lucide icon name (e.g. "Workflow", "Mail")', example: 'Workflow', type: String }),
    IsString(),
    IsOptional(),
    MaxLength(64),
    __metadata("design:type", String)
], CreateFlowDTO.prototype, "icon", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Gradient index string from gradients.ts (e.g. "0", "5")', example: '5', type: String }),
    IsString(),
    IsOptional(),
    MaxLength(64),
    __metadata("design:type", String)
], CreateFlowDTO.prototype, "gradient", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'ReactFlow graph definition: { nodes, edges, viewport }. Defaults to empty graph.',
        example: {
            nodes: [],
            edges: [],
            viewport: { x: 0, y: 0, zoom: 1 },
        },
        type: 'object',
        additionalProperties: true,
    }),
    IsObject(),
    IsOptional(),
    MaxJsonSize(GRAPH_PAYLOAD_MAX_JSON_BYTES),
    IsBoundedFlowGraph(),
    __metadata("design:type", Object)
], CreateFlowDTO.prototype, "data", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Source template (lineage). Set on clone-from-template; immutable thereafter.', example: '11111111-1111-1111-1111-111111111111', type: String, format: 'uuid' }),
    IsUUID(),
    IsOptional(),
    __metadata("design:type", String)
], CreateFlowDTO.prototype, "basedOnTemplateId", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Optional email notified IN ADDITION to the org-level list when this flow fails.',
        example: 'flow-owner@acme.com',
        type: String,
    }),
    IsOptional(),
    IsEmail(),
    MaxLength(255),
    __metadata("design:type", String)
], CreateFlowDTO.prototype, "flowFailureContact", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Address that is told of the end of every run (POST, HTTPS, public host only). Null: nobody is told.',
        example: 'https://example.com/webhook',
        type: String,
        nullable: true,
        maxLength: 2048,
    }),
    IsOptional(),
    IsPublicUrl({ protocols: ['https'] }),
    MaxLength(2048),
    __metadata("design:type", Object)
], CreateFlowDTO.prototype, "webhookUrl", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Secret of the organization with which these messages are signed (header `X-KF-Signature`, HMAC-SHA256 of the body). Null: they are not signed.',
        example: '6f2c7e1a-7b1d-4e1d-9f2e-2a8b1c4d6e10',
        type: String,
        format: 'uuid',
        nullable: true,
    }),
    IsOptional(),
    IsUUID(),
    __metadata("design:type", Object)
], CreateFlowDTO.prototype, "webhookSecretRefId", void 0);
export class UpdateFlowDTO {
    name;
    // Three-state field: absent = leave alone, null = clear, string = set.
    description;
    icon;
    gradient;
    data;
    isActive;
    autoDiagnoseEnabled;
    autoDiagnoseCooldownHours;
    // Three-state field: absent = leave alone, null = clear, string = set.
    flowFailureContact;
    // Both three-state: absent = leave alone, null = clear.
    webhookUrl;
    webhookSecretRefId;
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
    expectedVersionId;
}
__decorate([
    ApiPropertyOptional({ description: 'Human-readable flow name', example: 'New Lead Onboarding', type: String }),
    IsString(),
    IsOptional(),
    MaxLength(255),
    __metadata("design:type", String)
], UpdateFlowDTO.prototype, "name", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Optional flow description; pass null to clear, omit to leave unchanged', example: 'Updated description', type: String, nullable: true }),
    IsOptional(),
    ValidateIf((_, v) => v !== null),
    IsString(),
    MaxLength(1000),
    __metadata("design:type", Object)
], UpdateFlowDTO.prototype, "description", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Lucide icon name', example: 'Mail', type: String }),
    IsString(),
    IsOptional(),
    MaxLength(64),
    __metadata("design:type", String)
], UpdateFlowDTO.prototype, "icon", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Gradient index string', example: '3', type: String }),
    IsString(),
    IsOptional(),
    MaxLength(64),
    __metadata("design:type", String)
], UpdateFlowDTO.prototype, "gradient", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'ReactFlow graph definition: { nodes, edges, viewport }.',
        example: {
            nodes: [],
            edges: [],
            viewport: { x: 0, y: 0, zoom: 1 },
        },
        type: 'object',
        additionalProperties: true,
    }),
    IsObject(),
    IsOptional(),
    MaxJsonSize(GRAPH_PAYLOAD_MAX_JSON_BYTES),
    IsBoundedFlowGraph(),
    __metadata("design:type", Object)
], UpdateFlowDTO.prototype, "data", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Whether the flow is active', example: true, type: Boolean }),
    IsBoolean(),
    IsOptional(),
    __metadata("design:type", Boolean)
], UpdateFlowDTO.prototype, "isActive", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Enable automatic Assist diagnosis of failed runs (flux-credit billed).' }),
    IsBoolean(),
    IsOptional(),
    __metadata("design:type", Boolean)
], UpdateFlowDTO.prototype, "autoDiagnoseEnabled", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Cooldown between automatic diagnoses, in hours.', enum: [1, 6, 24] }),
    IsIn([1, 6, 24]),
    IsOptional(),
    __metadata("design:type", Number)
], UpdateFlowDTO.prototype, "autoDiagnoseCooldownHours", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Optional per-flow failure recipient; pass null to clear, omit to leave unchanged.',
        example: 'flow-owner@acme.com',
        type: String,
        nullable: true,
    }),
    IsOptional(),
    ValidateIf((_, v) => v !== null),
    IsEmail(),
    MaxLength(255),
    __metadata("design:type", Object)
], UpdateFlowDTO.prototype, "flowFailureContact", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Address that is told of the end of every run (POST, HTTPS, public host only). Null: nobody is told.',
        example: 'https://example.com/webhook',
        type: String,
        nullable: true,
        maxLength: 2048,
    }),
    IsOptional(),
    IsPublicUrl({ protocols: ['https'] }),
    MaxLength(2048),
    __metadata("design:type", Object)
], UpdateFlowDTO.prototype, "webhookUrl", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Secret of the organization with which these messages are signed (header `X-KF-Signature`, HMAC-SHA256 of the body). Null: they are not signed.',
        example: '6f2c7e1a-7b1d-4e1d-9f2e-2a8b1c4d6e10',
        type: String,
        format: 'uuid',
        nullable: true,
    }),
    IsOptional(),
    IsUUID(),
    __metadata("design:type", Object)
], UpdateFlowDTO.prototype, "webhookSecretRefId", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Optimistic-concurrency token: the draftVersionId (or publishedVersionId fallback) the client last observed. Checked only when `data` is also present; a mismatch returns 409 FLOW_VERSION_STALE. Omit to skip the concurrency check.',
        example: '6f2c7e1a-7b1d-4e1d-9f2e-2a8b1c4d6e10',
        type: String,
        format: 'uuid',
    }),
    IsUUID(),
    IsOptional(),
    __metadata("design:type", String)
], UpdateFlowDTO.prototype, "expectedVersionId", void 0);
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
export class FlowVersionConflictDTO {
    code;
    currentVersionId;
    currentVersionNumber;
    updatedByUserId;
    updatedAt;
}
__decorate([
    ApiProperty({ description: 'Discriminator for this conflict class.', example: 'FLOW_VERSION_STALE', type: String }),
    __metadata("design:type", String)
], FlowVersionConflictDTO.prototype, "code", void 0);
__decorate([
    ApiProperty({ description: 'The flow version id currently on the server; re-send this as expectedVersionId to overwrite.', example: '6f2c7e1a-7b1d-4e1d-9f2e-2a8b1c4d6e10', type: String, format: 'uuid' }),
    __metadata("design:type", String)
], FlowVersionConflictDTO.prototype, "currentVersionId", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Version number of the current server version; null when the row could not be read.', example: 7, type: Number, nullable: true }),
    __metadata("design:type", Object)
], FlowVersionConflictDTO.prototype, "currentVersionNumber", void 0);
__decorate([
    ApiPropertyOptional({ description: 'User id that authored the current server version; null when unknown.', example: '11111111-1111-1111-1111-111111111111', type: String, format: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], FlowVersionConflictDTO.prototype, "updatedByUserId", void 0);
__decorate([
    ApiPropertyOptional({ description: 'When the current server version was created; null when unknown.', example: '2026-08-03T12:00:00.000Z', type: String, format: 'date-time', nullable: true }),
    __metadata("design:type", Object)
], FlowVersionConflictDTO.prototype, "updatedAt", void 0);
export class FlowRowDTO {
    flowId;
    organizationId;
    name;
    description;
    icon;
    gradient;
    isActive;
    basedOnTemplateId;
    createdAt;
    updatedAt;
    componentIds;
    flowFailureContact;
}
__decorate([
    ApiProperty({ description: 'Unique flow identifier', example: '6f2c7e1a-7b1d-4e1d-9f2e-2a8b1c4d6e10', type: String, format: 'uuid' }),
    __metadata("design:type", String)
], FlowRowDTO.prototype, "flowId", void 0);
__decorate([
    ApiProperty({ description: 'Owning organization id', example: '11111111-1111-1111-1111-111111111111', type: String, format: 'uuid' }),
    __metadata("design:type", String)
], FlowRowDTO.prototype, "organizationId", void 0);
__decorate([
    ApiProperty({ description: 'Human-readable flow name', example: 'New Lead Onboarding', type: String }),
    __metadata("design:type", String)
], FlowRowDTO.prototype, "name", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Optional flow description', example: 'Routes new leads from form intake to CRM and Slack.', type: String, nullable: true }),
    __metadata("design:type", Object)
], FlowRowDTO.prototype, "description", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Lucide icon name', example: 'Workflow', type: String, nullable: true }),
    __metadata("design:type", Object)
], FlowRowDTO.prototype, "icon", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Gradient index string', example: '5', type: String, nullable: true }),
    __metadata("design:type", Object)
], FlowRowDTO.prototype, "gradient", void 0);
__decorate([
    ApiProperty({ description: 'Whether the flow may be triggered', example: true, type: Boolean }),
    __metadata("design:type", Boolean)
], FlowRowDTO.prototype, "isActive", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Source template id this flow was cloned from', example: null, type: String, format: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], FlowRowDTO.prototype, "basedOnTemplateId", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Standard createdDate; ISO 8601', type: String, format: 'date-time', nullable: true }),
    __metadata("design:type", Object)
], FlowRowDTO.prototype, "createdAt", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Standard updatedDate; ISO 8601', type: String, format: 'date-time', nullable: true }),
    __metadata("design:type", Object)
], FlowRowDTO.prototype, "updatedAt", void 0);
__decorate([
    ApiProperty({
        type: [String],
        description: 'Unique componentId values of every component vertex in the flow graph',
        example: ['http.request', 'slack.postMessage'],
    }),
    __metadata("design:type", Array)
], FlowRowDTO.prototype, "componentIds", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Optional per-flow failure recipient',
        example: null,
        type: String,
        nullable: true,
    }),
    __metadata("design:type", Object)
], FlowRowDTO.prototype, "flowFailureContact", void 0);
