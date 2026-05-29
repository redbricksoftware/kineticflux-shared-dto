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
exports.CreateFlowRunDTO = exports.FlowRun = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const maxJsonSize_validator_1 = require("../shared/validators/maxJsonSize.validator");
const typeorm_1 = require("typeorm");
const organization_entity_1 = require("../auth/organization.entity");
const user_entity_1 = require("../auth/user.entity");
const decorators_1 = require("../shared/decorators");
const uuid_1 = require("../shared/uuid");
const flowRun_enum_1 = require("../shared/enums/flowRun.enum");
const standardField_entity_1 = require("../shared/models/standardField.entity");
const flow_entity_1 = require("./flow.entity");
const flowVersion_entity_1 = require("./flowVersion.entity");
let FlowRun = class FlowRun {
    flowRunId;
    ensureFlowRunId() {
        if (!this.flowRunId) {
            this.flowRunId = (0, uuid_1.uuidv7)();
        }
    }
    organizationId;
    organization;
    flowId;
    flow;
    parentFlowRunId;
    parentFlowRun;
    flowVersionId;
    flowVersion;
    triggerId;
    trigger;
    status;
    triggeredBy;
    actorUserId;
    actorUser;
    priorityTier;
    kind;
    targetVertexId;
    inputs;
    flowSnapshot;
    result;
    vertexConfigHashes;
    seedOutputs;
    error;
    attempt;
    maxRetries;
    autoRetry;
    timeoutSeconds;
    workerId;
    startedAt;
    finishedAt;
    heartbeatAt;
    enqueuedAt;
    /**
     * SECURITY (audit runner-M2): per-run opaque nonce included in the BullMQ
     * job payload. The runner verifies the payload nonce against this column
     * before processing. A Redis-level attacker who replays a job payload
     * can't forge a valid nonce, and a freshly-enqueued legitimate job
     * always carries a fresh nonce.
     */
    enqueueNonce;
    rescueAttempt;
    executionTargetAgentId;
    retryAvailableAt;
    totalCostMicros;
    standardFields;
};
exports.FlowRun = FlowRun;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Unique flow-run identifier', example: '6f2c7e1a-7b1d-4e1d-9f2e-2a8b1c4d6e10', type: String, format: 'uuid' }),
    (0, decorators_1.PrimaryUuidV7Column)(),
    __metadata("design:type", String)
], FlowRun.prototype, "flowRunId", void 0);
__decorate([
    (0, typeorm_1.BeforeInsert)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], FlowRun.prototype, "ensureFlowRunId", null);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Owning organization id', example: '11111111-1111-1111-1111-111111111111', type: String, format: 'uuid' }),
    (0, typeorm_1.Column)({ type: 'uuid', nullable: false }),
    __metadata("design:type", String)
], FlowRun.prototype, "organizationId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Owning organization (relation)', type: () => organization_entity_1.Organization }),
    (0, typeorm_1.ManyToOne)(() => organization_entity_1.Organization, { nullable: false }),
    (0, typeorm_1.JoinColumn)({ name: 'organizationId', referencedColumnName: 'organizationId' }),
    __metadata("design:type", Object)
], FlowRun.prototype, "organization", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Flow being executed', example: '6f2c7e1a-7b1d-4e1d-9f2e-2a8b1c4d6e10', type: String, format: 'uuid' }),
    (0, typeorm_1.Column)({ type: 'uuid', nullable: false }),
    __metadata("design:type", String)
], FlowRun.prototype, "flowId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Flow being executed (relation)', type: () => flow_entity_1.Flow }),
    (0, typeorm_1.ManyToOne)(() => flow_entity_1.Flow, { nullable: false }),
    (0, typeorm_1.JoinColumn)({ name: 'flowId', referencedColumnName: 'flowId' }),
    __metadata("design:type", Object)
], FlowRun.prototype, "flow", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Original flow-run id this run is a manual rerun of; null when the run is the original', example: null, type: String, format: 'uuid', nullable: true }),
    (0, typeorm_1.Column)({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], FlowRun.prototype, "parentFlowRunId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Original FlowRun (relation); null when not a rerun', type: () => FlowRun, nullable: true }),
    (0, typeorm_1.ManyToOne)(() => FlowRun, { nullable: true }),
    (0, typeorm_1.JoinColumn)({ name: 'parentFlowRunId', referencedColumnName: 'flowRunId' }),
    __metadata("design:type", Object)
], FlowRun.prototype, "parentFlowRun", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'FlowVersion used for this run; null for pre-versioning runs', example: null, type: String, format: 'uuid', nullable: true }),
    (0, typeorm_1.Index)(),
    (0, typeorm_1.Column)({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], FlowRun.prototype, "flowVersionId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => flowVersion_entity_1.FlowVersion, { nullable: true }),
    (0, typeorm_1.JoinColumn)({ name: 'flowVersionId', referencedColumnName: 'flowVersionId' }),
    __metadata("design:type", Object)
], FlowRun.prototype, "flowVersion", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Trigger that initiated this run; null for manual / API / scheduled runs that did not pass through a Trigger row.', example: null, type: String, format: 'uuid', nullable: true }),
    (0, typeorm_1.Column)({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], FlowRun.prototype, "triggerId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Trigger (relation); null when not webhook/scheduled-triggered.', type: () => require('../triggers/trigger.entity').Trigger, nullable: true }),
    (0, typeorm_1.ManyToOne)(() => require('../triggers/trigger.entity').Trigger, { nullable: true, onDelete: 'SET NULL' }),
    (0, typeorm_1.JoinColumn)({ name: 'triggerId', referencedColumnName: 'triggerId' }),
    __metadata("design:type", Object)
], FlowRun.prototype, "trigger", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: flowRun_enum_1.RunStatusENUM, enumName: 'RunStatusENUM', description: 'Current run lifecycle status', example: flowRun_enum_1.RunStatusENUM.QUEUED }),
    (0, typeorm_1.Column)({ type: 'enum', enum: flowRun_enum_1.RunStatusENUM, nullable: false }),
    __metadata("design:type", String)
], FlowRun.prototype, "status", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: flowRun_enum_1.RunTriggerENUM, enumName: 'RunTriggerENUM', description: 'How this run was initiated', example: flowRun_enum_1.RunTriggerENUM.API }),
    (0, typeorm_1.Column)({ type: 'enum', enum: flowRun_enum_1.RunTriggerENUM, nullable: false }),
    __metadata("design:type", String)
], FlowRun.prototype, "triggeredBy", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'User id that initiated this run; null for system-triggered runs', example: null, type: String, format: 'uuid', nullable: true }),
    (0, typeorm_1.Column)({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], FlowRun.prototype, "actorUserId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'User that initiated this run (relation); null for system-triggered runs', type: () => user_entity_1.User, nullable: true }),
    (0, typeorm_1.ManyToOne)(() => user_entity_1.User, { nullable: true }),
    (0, typeorm_1.JoinColumn)({ name: 'actorUserId', referencedColumnName: 'userId' }),
    __metadata("design:type", Object)
], FlowRun.prototype, "actorUser", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: flowRun_enum_1.RunPriorityTierENUM, enumName: 'RunPriorityTierENUM', description: 'Priority queue tier for this run', example: flowRun_enum_1.RunPriorityTierENUM.DEFAULT }),
    (0, typeorm_1.Column)({ type: 'enum', enum: flowRun_enum_1.RunPriorityTierENUM, nullable: false }),
    __metadata("design:type", String)
], FlowRun.prototype, "priorityTier", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: flowRun_enum_1.FlowRunKindENUM, enumName: 'FlowRunKindENUM', description: 'FULL = whole graph; PARTIAL = a subgraph rooted at targetVertexId', example: flowRun_enum_1.FlowRunKindENUM.FULL }),
    (0, typeorm_1.Column)({ type: 'enum', enum: flowRun_enum_1.FlowRunKindENUM, nullable: false, default: flowRun_enum_1.FlowRunKindENUM.FULL }),
    __metadata("design:type", String)
], FlowRun.prototype, "kind", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Vertex id that is the target of a PARTIAL run; null for FULL runs', example: null, type: String, nullable: true }),
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], FlowRun.prototype, "targetVertexId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Input payload for the run', example: {}, type: 'object', additionalProperties: true }),
    (0, typeorm_1.Column)({ type: 'jsonb', nullable: false, default: () => `'{}'` }),
    __metadata("design:type", Object)
], FlowRun.prototype, "inputs", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Snapshot of the flow graph at enqueue time so the run is immutable to subsequent edits',
        type: 'object',
        additionalProperties: true,
        example: { nodes: [], edges: [], viewport: { x: 0, y: 0, zoom: 1 } },
    }),
    (0, typeorm_1.Column)({ type: 'jsonb', nullable: false }),
    __metadata("design:type", Object)
], FlowRun.prototype, "flowSnapshot", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Final result envelope from the engine; null until the run terminates', example: null, type: 'object', additionalProperties: true, nullable: true }),
    (0, typeorm_1.Column)({ type: 'jsonb', nullable: true }),
    __metadata("design:type", Object)
], FlowRun.prototype, "result", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Per-vertex configuration hashes used for partial-run reuse', example: null, type: 'object', additionalProperties: { type: 'string' }, nullable: true }),
    (0, typeorm_1.Column)({ type: 'jsonb', nullable: true }),
    __metadata("design:type", Object)
], FlowRun.prototype, "vertexConfigHashes", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Per-vertex outputs reused from prior runs (PARTIAL with REUSE strategy)', example: null, type: 'object', additionalProperties: true, nullable: true }),
    (0, typeorm_1.Column)({ type: 'jsonb', nullable: true }),
    __metadata("design:type", Object)
], FlowRun.prototype, "seedOutputs", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Terminal error JSON when status is FAILED/TIMED_OUT; null otherwise', example: null, type: 'object', additionalProperties: true, nullable: true }),
    (0, typeorm_1.Column)({ type: 'jsonb', nullable: true }),
    __metadata("design:type", Object)
], FlowRun.prototype, "error", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Current attempt number (1-based, including the first try)', example: 1, type: Number }),
    (0, typeorm_1.Column)({ type: 'int', nullable: false, default: 1 }),
    __metadata("design:type", Number)
], FlowRun.prototype, "attempt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Maximum retry attempts (including the first try)', example: 3, type: Number }),
    (0, typeorm_1.Column)({ type: 'int', nullable: false, default: 3 }),
    __metadata("design:type", Number)
], FlowRun.prototype, "maxRetries", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Whether the engine should auto-retry on transient failures', example: true, type: Boolean }),
    (0, typeorm_1.Column)({ type: 'boolean', nullable: false, default: true }),
    __metadata("design:type", Boolean)
], FlowRun.prototype, "autoRetry", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Per-run timeout in seconds; null = use default', example: null, type: Number, nullable: true }),
    (0, typeorm_1.Column)({ type: 'int', nullable: true }),
    __metadata("design:type", Object)
], FlowRun.prototype, "timeoutSeconds", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Worker id that picked up this run; null until claimed', example: null, type: String, nullable: true }),
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], FlowRun.prototype, "workerId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'When the worker began executing this run', example: null, type: String, format: 'date-time', nullable: true }),
    (0, typeorm_1.Column)({ type: 'timestamptz', nullable: true }),
    __metadata("design:type", Object)
], FlowRun.prototype, "startedAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'When the run reached a terminal state', example: null, type: String, format: 'date-time', nullable: true }),
    (0, typeorm_1.Column)({ type: 'timestamptz', nullable: true }),
    __metadata("design:type", Object)
], FlowRun.prototype, "finishedAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Last heartbeat from the worker; used for stuck-run detection', example: null, type: String, format: 'date-time', nullable: true }),
    (0, typeorm_1.Column)({ type: 'timestamptz', nullable: true }),
    __metadata("design:type", Object)
], FlowRun.prototype, "heartbeatAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'When the run was enqueued', example: '2026-05-09T12:00:00.000Z', type: String, format: 'date-time' }),
    (0, typeorm_1.CreateDateColumn)({ type: 'timestamptz', name: 'enqueuedAt' }),
    __metadata("design:type", Date)
], FlowRun.prototype, "enqueuedAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Per-enqueue opaque nonce; verified by the worker.', example: '3f1a4e2b-8c91-49b7-9c1f-9a2b3c4d5e6f', type: String, nullable: true, format: 'uuid' }),
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], FlowRun.prototype, "enqueueNonce", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Number of times the stuck-queued sweeper has attempted to rescue this run', example: 0, type: Number }),
    (0, typeorm_1.Column)({ type: 'smallint', nullable: false, default: 0 }),
    __metadata("design:type", Number)
], FlowRun.prototype, "rescueAttempt", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid', nullable: true }),
    (0, typeorm_1.Index)(),
    (0, swagger_1.ApiPropertyOptional)(),
    __metadata("design:type", Object)
], FlowRun.prototype, "executionTargetAgentId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'timestamptz', nullable: true }),
    (0, swagger_1.ApiPropertyOptional)({ description: 'On-prem retry timing. NULL = immediately dispatchable.' }),
    __metadata("design:type", Object)
], FlowRun.prototype, "retryAvailableAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Sum of costMicros across all vertex rows for this run.', example: '4231', type: String }),
    (0, typeorm_1.Column)({ type: 'bigint', nullable: false, default: 0 }),
    __metadata("design:type", String)
], FlowRun.prototype, "totalCostMicros", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Standard audit fields (createdDate, updatedDate, createdBy, updatedBy)', type: () => standardField_entity_1.StandardFields }),
    (0, typeorm_1.Column)(() => standardField_entity_1.StandardFields, { prefix: false }),
    __metadata("design:type", standardField_entity_1.StandardFields)
], FlowRun.prototype, "standardFields", void 0);
exports.FlowRun = FlowRun = __decorate([
    (0, typeorm_1.Check)(`("kind" = 'FULL' AND "targetVertexId" IS NULL) OR ("kind" = 'PARTIAL' AND "targetVertexId" IS NOT NULL)`),
    (0, typeorm_1.Index)(['organizationId', 'status']),
    (0, typeorm_1.Index)(['status', 'heartbeatAt']),
    (0, typeorm_1.Index)(['status', 'enqueuedAt']),
    (0, typeorm_1.Index)(['parentFlowRunId']),
    (0, typeorm_1.Entity)('flow_runs')
], FlowRun);
class CreateFlowRunDTO {
    organizationId;
    flowId;
    triggeredBy;
    actorUserId;
    priorityTier;
    inputs;
    timeoutSeconds;
    maxRetries;
    parentFlowRunId;
    triggerId;
}
exports.CreateFlowRunDTO = CreateFlowRunDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Owning organization id', example: '11111111-1111-1111-1111-111111111111', type: String, format: 'uuid' }),
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], CreateFlowRunDTO.prototype, "organizationId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Flow to execute', example: '6f2c7e1a-7b1d-4e1d-9f2e-2a8b1c4d6e10', type: String, format: 'uuid' }),
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], CreateFlowRunDTO.prototype, "flowId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: flowRun_enum_1.RunTriggerENUM, enumName: 'RunTriggerENUM', description: 'How this run was initiated', example: flowRun_enum_1.RunTriggerENUM.API }),
    (0, class_validator_1.IsEnum)(flowRun_enum_1.RunTriggerENUM),
    __metadata("design:type", String)
], CreateFlowRunDTO.prototype, "triggeredBy", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'User who initiated this run', example: '11111111-1111-1111-1111-111111111111', type: String, format: 'uuid' }),
    (0, class_validator_1.IsUUID)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateFlowRunDTO.prototype, "actorUserId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ enum: flowRun_enum_1.RunPriorityTierENUM, enumName: 'RunPriorityTierENUM', description: 'Priority queue tier override; defaults to org tier' }),
    (0, class_validator_1.IsEnum)(flowRun_enum_1.RunPriorityTierENUM),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateFlowRunDTO.prototype, "priorityTier", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Input payload for the run', example: {}, type: 'object', additionalProperties: true }),
    (0, class_validator_1.IsObject)(),
    (0, class_validator_1.IsOptional)(),
    (0, maxJsonSize_validator_1.MaxJsonSize)(512 * 1024),
    __metadata("design:type", Object)
], CreateFlowRunDTO.prototype, "inputs", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Per-run timeout in seconds; clamped to global ceiling', example: 600, type: Number }),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], CreateFlowRunDTO.prototype, "timeoutSeconds", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Maximum retry attempts (including the first)', example: 3, type: Number }),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], CreateFlowRunDTO.prototype, "maxRetries", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Original FlowRun this is a manual rerun of', example: null, type: String, format: 'uuid' }),
    (0, class_validator_1.IsUUID)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateFlowRunDTO.prototype, "parentFlowRunId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Trigger that initiated this run; null for manual / API / scheduled runs.', example: null, type: String, format: 'uuid' }),
    (0, class_validator_1.IsUUID)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], CreateFlowRunDTO.prototype, "triggerId", void 0);
