"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FlowRowDTO = exports.UpdateFlowDTO = exports.CreateFlowDTO = exports.Flow = exports.GRAPH_PAYLOAD_MAX_NODE_DATA_BYTES = void 0;
exports.IsBoundedFlowGraph = IsBoundedFlowGraph;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const graphPayload_dto_1 = require("../templates/graphPayload.dto");
const maxJsonSize_validator_1 = require("../shared/validators/maxJsonSize.validator");
const typeorm_1 = require("typeorm");
const organization_entity_1 = require("../auth/organization.entity");
const user_entity_1 = require("../auth/user.entity");
const decorators_1 = require("../shared/decorators");
const standardField_entity_1 = require("../shared/models/standardField.entity");
const template_entity_1 = require("../templates/template.entity");
// Per-node serialized-data ceiling. A node's `data` blob holds component config;
// a single node should never carry hundreds of KB. Bounds the cost of a graph that
// stays under node/edge counts but smuggles a huge payload in one node.
exports.GRAPH_PAYLOAD_MAX_NODE_DATA_BYTES = 256 * 1024;
let IsBoundedFlowGraphConstraint = class IsBoundedFlowGraphConstraint {
    validate(value) {
        if (value === null || value === undefined)
            return true;
        if (typeof value !== 'object' || Array.isArray(value))
            return false;
        const v = value;
        if (v.nodes !== undefined) {
            if (!Array.isArray(v.nodes))
                return false;
            if (v.nodes.length > graphPayload_dto_1.GRAPH_PAYLOAD_MAX_NODES)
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
                    if (Buffer.byteLength(serialized, 'utf8') > exports.GRAPH_PAYLOAD_MAX_NODE_DATA_BYTES)
                        return false;
                }
            }
        }
        if (v.edges !== undefined) {
            if (!Array.isArray(v.edges))
                return false;
            if (v.edges.length > graphPayload_dto_1.GRAPH_PAYLOAD_MAX_EDGES)
                return false;
        }
        return true;
    }
    defaultMessage() {
        return `data must be { nodes?: array (<= ${graphPayload_dto_1.GRAPH_PAYLOAD_MAX_NODES}, each with a string id and <= ${exports.GRAPH_PAYLOAD_MAX_NODE_DATA_BYTES}-byte data), edges?: array (<= ${graphPayload_dto_1.GRAPH_PAYLOAD_MAX_EDGES}) }`;
    }
};
IsBoundedFlowGraphConstraint = __decorate([
    (0, class_validator_1.ValidatorConstraint)({ name: 'IsBoundedFlowGraph', async: false })
], IsBoundedFlowGraphConstraint);
function IsBoundedFlowGraph(opts) {
    return (0, class_validator_1.Validate)(IsBoundedFlowGraphConstraint, opts);
}
let Flow = class Flow {
    flowId;
    organizationId;
    organization;
    name;
    isActive;
    description;
    icon;
    gradient;
    basedOnTemplateId;
    basedOnTemplate;
    // ─── Version pointers ────────────────────────────────────────────────────
    publishedVersionId;
    // Lazy arrow to avoid circular reference at module evaluation time.
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    publishedVersion;
    draftVersionId;
    // eslint-disable-next-line @typescript-eslint/no-require-imports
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
    //
    // F4 Step 5 finding + DEFERRAL: the `flows` table carries TWO soft-delete
    // timestamps — this hand-rolled `deletedAt` (a plain @Column, paired with the
    // audit `deletedByUserId`) AND the embedded StandardFields `deletedDate`
    // (a @DeleteDateColumn, which is what TypeORM's softRemove() actually drives).
    // That is a genuine duplication. Consolidating onto StandardFields.deletedDate
    // is the desired end-state, BUT deferred pre-launch because:
    //   1. `deletedAt` has a companion `deletedByUserId` (who-deleted audit) with
    //      NO equivalent on StandardFields — collapsing loses that semantic unless
    //      a `deletedByUserId` is also added alongside `deletedDate`.
    //   2. svc query sites filter `deletedAt IS NULL`; dropping the column here
    //      without a coordinated svc query rewrite + backfill of
    //      deletedDate <- deletedAt would break svc at runtime BEFORE the Lane S
    //      drop migration lands.
    // Decision: KEEP both for now; track consolidation as a follow-up that lands
    // the svc query rewrite + backfill + Lane S column-drop together. No entity
    // change made in F4.
    deletedAt;
    deletedByUserId;
    deletedByUser;
    // ─── Standard audit fields ───────────────────────────────────────────────
    standardFields;
    executionTargetAgentId;
    proServiceQuoteActive;
};
exports.Flow = Flow;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Unique flow identifier', example: '6f2c7e1a-7b1d-4e1d-9f2e-2a8b1c4d6e10', type: String, format: 'uuid' }),
    (0, decorators_1.PrimaryUuidV7Column)(),
    __metadata("design:type", String)
], Flow.prototype, "flowId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Owning organization id', example: '11111111-1111-1111-1111-111111111111', type: String, format: 'uuid' }),
    (0, typeorm_1.Index)(),
    (0, typeorm_1.Column)({ type: 'uuid', nullable: false }),
    __metadata("design:type", String)
], Flow.prototype, "organizationId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Owning organization (relation)', type: () => organization_entity_1.Organization }),
    (0, typeorm_1.ManyToOne)(() => organization_entity_1.Organization, { nullable: false }),
    (0, typeorm_1.JoinColumn)({ name: 'organizationId', referencedColumnName: 'organizationId' }),
    __metadata("design:type", Object)
], Flow.prototype, "organization", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Human-readable flow name', example: 'New Lead Onboarding', type: String }),
    (0, typeorm_1.Column)({ nullable: false }),
    __metadata("design:type", String)
], Flow.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Whether the flow may be triggered', example: true, type: Boolean }),
    (0, typeorm_1.Column)({ type: 'boolean', default: true }),
    __metadata("design:type", Boolean)
], Flow.prototype, "isActive", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Optional flow description', example: 'Routes new leads from form intake to CRM and Slack.', type: String, nullable: true }),
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], Flow.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Lucide icon name (e.g. "Workflow", "Mail")', example: 'Workflow', type: String, nullable: true }),
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], Flow.prototype, "icon", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Gradient index string from gradients.ts', example: '5', type: String, nullable: true }),
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], Flow.prototype, "gradient", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Source template id this flow was cloned from (lineage); null if authored from scratch', example: null, type: String, format: 'uuid', nullable: true }),
    (0, typeorm_1.Index)(),
    (0, typeorm_1.Column)({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], Flow.prototype, "basedOnTemplateId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Source template (relation); null if authored from scratch', type: () => template_entity_1.Template, nullable: true }),
    (0, typeorm_1.ManyToOne)(() => template_entity_1.Template, { nullable: true, onDelete: 'SET NULL' }),
    (0, typeorm_1.JoinColumn)({ name: 'basedOnTemplateId', referencedColumnName: 'templateId' }),
    __metadata("design:type", Object)
], Flow.prototype, "basedOnTemplate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Currently published FlowVersion id; null until first publish', example: null, type: String, format: 'uuid', nullable: true }),
    (0, typeorm_1.Column)({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], Flow.prototype, "publishedVersionId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => require('./flowVersion.entity').FlowVersion, { nullable: true, onDelete: 'SET NULL' }),
    (0, typeorm_1.JoinColumn)({ name: 'publishedVersionId', referencedColumnName: 'flowVersionId' }),
    __metadata("design:type", Object)
], Flow.prototype, "publishedVersion", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Working draft FlowVersion id; null when no edits since last publish', example: null, type: String, format: 'uuid', nullable: true }),
    (0, typeorm_1.Column)({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], Flow.prototype, "draftVersionId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => require('./flowVersion.entity').FlowVersion, { nullable: true, onDelete: 'SET NULL' }),
    (0, typeorm_1.JoinColumn)({ name: 'draftVersionId', referencedColumnName: 'flowVersionId' }),
    __metadata("design:type", Object)
], Flow.prototype, "draftVersion", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'True when this flow was scaffolded as a temporary test-run target for a template edit session; purged by a scheduled cleanup job.', example: false, type: Boolean }),
    (0, typeorm_1.Column)({ type: 'boolean', nullable: false, default: false }),
    __metadata("design:type", Boolean)
], Flow.prototype, "isEphemeralTestRun", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Whether the flow is currently locked for editing by another user', example: false, type: Boolean }),
    (0, typeorm_1.Column)({ type: 'boolean', default: false }),
    __metadata("design:type", Boolean)
], Flow.prototype, "isLocked", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'User id holding the editor lock; null when unlocked', example: null, type: String, format: 'uuid', nullable: true }),
    (0, typeorm_1.Column)({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], Flow.prototype, "lockedByUserId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'User holding the editor lock (relation)', type: () => user_entity_1.User, nullable: true }),
    (0, typeorm_1.ManyToOne)(() => user_entity_1.User, { nullable: true, onDelete: 'SET NULL' }),
    (0, typeorm_1.JoinColumn)({ name: 'lockedByUserId', referencedColumnName: 'userId' }),
    __metadata("design:type", Object)
], Flow.prototype, "lockedByUser", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'When the editor lock was acquired', example: null, type: String, format: 'date-time', nullable: true }),
    (0, typeorm_1.Column)({ type: 'timestamptz', nullable: true }),
    __metadata("design:type", Object)
], Flow.prototype, "lockedAt", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Optional email notified IN ADDITION to the org-level list when this flow fails. Null = none.',
        example: 'flow-owner@acme.com',
        type: String,
        nullable: true,
    }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 255, nullable: true }),
    __metadata("design:type", Object)
], Flow.prototype, "flowFailureContact", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Outbound webhook URL — POST on terminal run status. Null = no webhook.',
        example: 'https://example.com/webhook',
        type: String,
        nullable: true,
    }),
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], Flow.prototype, "webhookUrl", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'SecretRef id for HMAC signing of outbound webhook payloads. Null = unsigned.',
        example: null,
        type: String,
        format: 'uuid',
        nullable: true,
    }),
    (0, typeorm_1.Column)({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], Flow.prototype, "webhookSecretRefId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'When this flow was soft-deleted; null if active',
        example: null,
        type: String,
        format: 'date-time',
        nullable: true,
    }),
    (0, typeorm_1.Index)(),
    (0, typeorm_1.Column)({ type: 'timestamptz', nullable: true }),
    __metadata("design:type", Object)
], Flow.prototype, "deletedAt", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'User who deleted this flow; null if active',
        example: null,
        type: String,
        format: 'uuid',
        nullable: true,
    }),
    (0, typeorm_1.Column)({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], Flow.prototype, "deletedByUserId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'User who deleted this flow (relation)', type: () => user_entity_1.User, nullable: true }),
    (0, typeorm_1.ManyToOne)(() => user_entity_1.User, { nullable: true, onDelete: 'SET NULL' }),
    (0, typeorm_1.JoinColumn)({ name: 'deletedByUserId', referencedColumnName: 'userId' }),
    __metadata("design:type", Object)
], Flow.prototype, "deletedByUser", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Standard audit fields (createdDate, updatedDate, createdBy, updatedBy)', type: () => standardField_entity_1.StandardFields }),
    (0, typeorm_1.Column)(() => standardField_entity_1.StandardFields, { prefix: false }),
    __metadata("design:type", standardField_entity_1.StandardFields)
], Flow.prototype, "standardFields", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid', nullable: true }),
    (0, typeorm_1.Index)(),
    (0, swagger_1.ApiPropertyOptional)({ description: 'NULL = run in cloud. Non-NULL = run on the named agent.' }),
    __metadata("design:type", Object)
], Flow.prototype, "executionTargetAgentId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'True when there is an active open/in-progress pro-service quote for this flow', example: false, type: Boolean }),
    (0, typeorm_1.Column)({ type: 'boolean', default: false, nullable: false }),
    __metadata("design:type", Boolean)
], Flow.prototype, "proServiceQuoteActive", void 0);
exports.Flow = Flow = __decorate([
    (0, typeorm_1.Index)('idx_flow_ephemeral_created', ['isEphemeralTestRun', 'standardFields.createdDate']),
    (0, typeorm_1.Entity)('flows')
], Flow);
class CreateFlowDTO {
    name;
    description;
    icon;
    gradient;
    data;
    basedOnTemplateId;
    flowFailureContact;
}
exports.CreateFlowDTO = CreateFlowDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Human-readable flow name', example: 'New Lead Onboarding', type: String }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", String)
], CreateFlowDTO.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Optional flow description', example: 'Routes new leads from form intake to CRM and Slack.', type: String }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(1000),
    __metadata("design:type", String)
], CreateFlowDTO.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Lucide icon name (e.g. "Workflow", "Mail")', example: 'Workflow', type: String }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(64),
    __metadata("design:type", String)
], CreateFlowDTO.prototype, "icon", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Gradient index string from gradients.ts (e.g. "0", "5")', example: '5', type: String }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(64),
    __metadata("design:type", String)
], CreateFlowDTO.prototype, "gradient", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'ReactFlow graph definition: { nodes, edges, viewport }. Defaults to empty graph.',
        example: {
            nodes: [],
            edges: [],
            viewport: { x: 0, y: 0, zoom: 1 },
        },
        type: 'object',
        additionalProperties: true,
    }),
    (0, class_validator_1.IsObject)(),
    (0, class_validator_1.IsOptional)(),
    (0, maxJsonSize_validator_1.MaxJsonSize)(2 * 1024 * 1024),
    IsBoundedFlowGraph(),
    __metadata("design:type", Object)
], CreateFlowDTO.prototype, "data", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Source template (lineage). Set on clone-from-template; immutable thereafter.', example: '11111111-1111-1111-1111-111111111111', type: String, format: 'uuid' }),
    (0, class_validator_1.IsUUID)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateFlowDTO.prototype, "basedOnTemplateId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Optional email notified IN ADDITION to the org-level list when this flow fails.',
        example: 'flow-owner@acme.com',
        type: String,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEmail)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", String)
], CreateFlowDTO.prototype, "flowFailureContact", void 0);
class UpdateFlowDTO {
    name;
    // Three-state field: absent = leave alone, null = clear, string = set.
    description;
    icon;
    gradient;
    data;
    isActive;
    // Three-state field: absent = leave alone, null = clear, string = set.
    flowFailureContact;
}
exports.UpdateFlowDTO = UpdateFlowDTO;
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Human-readable flow name', example: 'New Lead Onboarding', type: String }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", String)
], UpdateFlowDTO.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Optional flow description; pass null to clear, omit to leave unchanged', example: 'Updated description', type: String, nullable: true }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.ValidateIf)((_, v) => v !== null),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(1000),
    __metadata("design:type", Object)
], UpdateFlowDTO.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Lucide icon name', example: 'Mail', type: String }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(64),
    __metadata("design:type", String)
], UpdateFlowDTO.prototype, "icon", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Gradient index string', example: '3', type: String }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.MaxLength)(64),
    __metadata("design:type", String)
], UpdateFlowDTO.prototype, "gradient", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'ReactFlow graph definition: { nodes, edges, viewport }.',
        example: {
            nodes: [],
            edges: [],
            viewport: { x: 0, y: 0, zoom: 1 },
        },
        type: 'object',
        additionalProperties: true,
    }),
    (0, class_validator_1.IsObject)(),
    (0, class_validator_1.IsOptional)(),
    (0, maxJsonSize_validator_1.MaxJsonSize)(2 * 1024 * 1024),
    IsBoundedFlowGraph(),
    __metadata("design:type", Object)
], UpdateFlowDTO.prototype, "data", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Whether the flow is active', example: true, type: Boolean }),
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], UpdateFlowDTO.prototype, "isActive", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Optional per-flow failure recipient; pass null to clear, omit to leave unchanged.',
        example: 'flow-owner@acme.com',
        type: String,
        nullable: true,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.ValidateIf)((_, v) => v !== null),
    (0, class_validator_1.IsEmail)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", Object)
], UpdateFlowDTO.prototype, "flowFailureContact", void 0);
class FlowRowDTO {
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
exports.FlowRowDTO = FlowRowDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Unique flow identifier', example: '6f2c7e1a-7b1d-4e1d-9f2e-2a8b1c4d6e10', type: String, format: 'uuid' }),
    __metadata("design:type", String)
], FlowRowDTO.prototype, "flowId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Owning organization id', example: '11111111-1111-1111-1111-111111111111', type: String, format: 'uuid' }),
    __metadata("design:type", String)
], FlowRowDTO.prototype, "organizationId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Human-readable flow name', example: 'New Lead Onboarding', type: String }),
    __metadata("design:type", String)
], FlowRowDTO.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Optional flow description', example: 'Routes new leads from form intake to CRM and Slack.', type: String, nullable: true }),
    __metadata("design:type", Object)
], FlowRowDTO.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Lucide icon name', example: 'Workflow', type: String, nullable: true }),
    __metadata("design:type", Object)
], FlowRowDTO.prototype, "icon", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Gradient index string', example: '5', type: String, nullable: true }),
    __metadata("design:type", Object)
], FlowRowDTO.prototype, "gradient", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Whether the flow may be triggered', example: true, type: Boolean }),
    __metadata("design:type", Boolean)
], FlowRowDTO.prototype, "isActive", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Source template id this flow was cloned from', example: null, type: String, format: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], FlowRowDTO.prototype, "basedOnTemplateId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Standard createdDate; ISO 8601', type: String, format: 'date-time', nullable: true }),
    __metadata("design:type", Object)
], FlowRowDTO.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Standard updatedDate; ISO 8601', type: String, format: 'date-time', nullable: true }),
    __metadata("design:type", Object)
], FlowRowDTO.prototype, "updatedAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        type: [String],
        description: 'Unique componentId values of every component vertex in the flow graph',
        example: ['http.request', 'slack.postMessage'],
    }),
    __metadata("design:type", Array)
], FlowRowDTO.prototype, "componentIds", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Optional per-flow failure recipient',
        example: null,
        type: String,
        nullable: true,
    }),
    __metadata("design:type", Object)
], FlowRowDTO.prototype, "flowFailureContact", void 0);
