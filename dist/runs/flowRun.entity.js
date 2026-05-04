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
const typeorm_1 = require("typeorm");
const organization_entity_1 = require("../auth/organization.entity");
const user_entity_1 = require("../auth/user.entity");
const flowRun_enum_1 = require("../shared/enums/flowRun.enum");
const standardField_entity_1 = require("../shared/models/standardField.entity");
const flow_entity_1 = require("./flow.entity");
let FlowRun = class FlowRun {
    flowRunId;
    organizationId;
    organization;
    flowId;
    flow;
    parentFlowRunId;
    parentFlowRun;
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
    standardFields;
};
exports.FlowRun = FlowRun;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], FlowRun.prototype, "flowRunId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid', nullable: false }),
    __metadata("design:type", String)
], FlowRun.prototype, "organizationId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => organization_entity_1.Organization, { nullable: false }),
    (0, typeorm_1.JoinColumn)({ name: 'organizationId', referencedColumnName: 'organizationId' }),
    __metadata("design:type", Object)
], FlowRun.prototype, "organization", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid', nullable: false }),
    __metadata("design:type", String)
], FlowRun.prototype, "flowId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => flow_entity_1.Flow, { nullable: false }),
    (0, typeorm_1.JoinColumn)({ name: 'flowId', referencedColumnName: 'flowId' }),
    __metadata("design:type", Object)
], FlowRun.prototype, "flow", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], FlowRun.prototype, "parentFlowRunId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => FlowRun, { nullable: true }),
    (0, typeorm_1.JoinColumn)({ name: 'parentFlowRunId', referencedColumnName: 'flowRunId' }),
    __metadata("design:type", Object)
], FlowRun.prototype, "parentFlowRun", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'enum', enum: flowRun_enum_1.RunStatusENUM, nullable: false }),
    __metadata("design:type", String)
], FlowRun.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'enum', enum: flowRun_enum_1.RunTriggerENUM, nullable: false }),
    __metadata("design:type", String)
], FlowRun.prototype, "triggeredBy", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], FlowRun.prototype, "actorUserId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => user_entity_1.User, { nullable: true }),
    (0, typeorm_1.JoinColumn)({ name: 'actorUserId', referencedColumnName: 'userId' }),
    __metadata("design:type", Object)
], FlowRun.prototype, "actorUser", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'enum', enum: flowRun_enum_1.RunPriorityTierENUM, nullable: false }),
    __metadata("design:type", String)
], FlowRun.prototype, "priorityTier", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'enum', enum: flowRun_enum_1.FlowRunKindENUM, nullable: false, default: flowRun_enum_1.FlowRunKindENUM.FULL }),
    __metadata("design:type", String)
], FlowRun.prototype, "kind", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], FlowRun.prototype, "targetVertexId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'jsonb', nullable: false, default: () => `'{}'` }),
    __metadata("design:type", Object)
], FlowRun.prototype, "inputs", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'jsonb', nullable: false }),
    __metadata("design:type", Object)
], FlowRun.prototype, "flowSnapshot", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'jsonb', nullable: true }),
    __metadata("design:type", Object)
], FlowRun.prototype, "result", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'jsonb', nullable: true }),
    __metadata("design:type", Object)
], FlowRun.prototype, "vertexConfigHashes", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'jsonb', nullable: true }),
    __metadata("design:type", Object)
], FlowRun.prototype, "seedOutputs", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'jsonb', nullable: true }),
    __metadata("design:type", Object)
], FlowRun.prototype, "error", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', nullable: false, default: 1 }),
    __metadata("design:type", Number)
], FlowRun.prototype, "attempt", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', nullable: false, default: 3 }),
    __metadata("design:type", Number)
], FlowRun.prototype, "maxRetries", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'boolean', nullable: false, default: true }),
    __metadata("design:type", Boolean)
], FlowRun.prototype, "autoRetry", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', nullable: true }),
    __metadata("design:type", Object)
], FlowRun.prototype, "timeoutSeconds", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], FlowRun.prototype, "workerId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'timestamptz', nullable: true }),
    __metadata("design:type", Object)
], FlowRun.prototype, "startedAt", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'timestamptz', nullable: true }),
    __metadata("design:type", Object)
], FlowRun.prototype, "finishedAt", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'timestamptz', nullable: true }),
    __metadata("design:type", Object)
], FlowRun.prototype, "heartbeatAt", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ type: 'timestamptz', name: 'enqueuedAt' }),
    __metadata("design:type", Date)
], FlowRun.prototype, "enqueuedAt", void 0);
__decorate([
    (0, typeorm_1.Column)(() => standardField_entity_1.StandardFields, { prefix: false }),
    __metadata("design:type", standardField_entity_1.StandardFields)
], FlowRun.prototype, "standardFields", void 0);
exports.FlowRun = FlowRun = __decorate([
    (0, typeorm_1.Check)(`("kind" = 'FULL' AND "targetVertexId" IS NULL) OR ("kind" = 'PARTIAL' AND "targetVertexId" IS NOT NULL)`),
    (0, typeorm_1.Index)(['organizationId', 'status']),
    (0, typeorm_1.Index)(['status', 'heartbeatAt']),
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
}
exports.CreateFlowRunDTO = CreateFlowRunDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Owning organization', format: 'uuid' }),
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], CreateFlowRunDTO.prototype, "organizationId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Flow to execute', format: 'uuid' }),
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], CreateFlowRunDTO.prototype, "flowId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: flowRun_enum_1.RunTriggerENUM, description: 'How this run was initiated' }),
    (0, class_validator_1.IsEnum)(flowRun_enum_1.RunTriggerENUM),
    __metadata("design:type", String)
], CreateFlowRunDTO.prototype, "triggeredBy", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'User who initiated this run', format: 'uuid' }),
    (0, class_validator_1.IsUUID)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateFlowRunDTO.prototype, "actorUserId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ enum: flowRun_enum_1.RunPriorityTierENUM, description: 'Priority queue tier override; defaults to org tier' }),
    (0, class_validator_1.IsEnum)(flowRun_enum_1.RunPriorityTierENUM),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateFlowRunDTO.prototype, "priorityTier", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Input payload for the run', example: {} }),
    (0, class_validator_1.IsObject)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], CreateFlowRunDTO.prototype, "inputs", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Per-run timeout in seconds; clamped to global ceiling' }),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], CreateFlowRunDTO.prototype, "timeoutSeconds", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Maximum retry attempts (including the first)', example: 3 }),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Number)
], CreateFlowRunDTO.prototype, "maxRetries", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Original FlowRun this is a manual rerun of', format: 'uuid' }),
    (0, class_validator_1.IsUUID)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", String)
], CreateFlowRunDTO.prototype, "parentFlowRunId", void 0);
