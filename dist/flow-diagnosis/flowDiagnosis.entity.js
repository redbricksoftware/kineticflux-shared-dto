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
import { BeforeInsert, Column, Entity, Index, JoinColumn, ManyToOne, } from 'typeorm';
import { Organization } from '../auth/organization.entity.js';
import { PrimaryUuidV7Column } from '../shared/decorators/index.js';
import { StandardFields } from '../shared/models/standardField.entity.js';
import { uuidv7 } from '../shared/uuid.js';
import { FlowDiagnosisStatusENUM } from '../shared/enums/flowDiagnosis.enum.js';
// AUTODIAG task 1: one row per automatic/manual Assist diagnosis of a failed
// flow run. Written by the (future) svc diagnosis job; read via
// RunDiagnosisResponseDTO by the run-detail and canvas-banner surfaces.
//
// NOTE on the first index below: 'createdDate' lives on the embedded
// StandardFields column (`@Column(() => StandardFields, { prefix: false })`),
// not as a direct property of FlowDiagnosis. TypeORM's class-level @Index
// resolves each given name against `ColumnMetadata.propertyPath`, and an
// embedded column's propertyPath is `<embeddedPropertyName>.<columnName>`
// (verified empirically against this repo's pinned typeorm — a bare
// 'createdDate' throws "Index ... contains column that is missing in the
// entity" at DataSource.buildMetadatas() time). The dotted path
// 'standardFields.createdDate' resolves correctly and still emits the flat
// physical column name (`createdDate`, respecting prefix: false) into the
// generated index DDL.
let FlowDiagnosis = class FlowDiagnosis {
    diagnosisId;
    ensureId() {
        if (!this.diagnosisId) {
            this.diagnosisId = uuidv7();
        }
    }
    organizationId;
    organization;
    flowId;
    flowRunId;
    flowVersionId;
    errorSignature;
    status;
    // MUST be read together with `status`, never alone. On a FAILED row this says why
    // the diagnosis is terminal (LLM_ERROR | LLM_TIMEOUT | CONTEXT_ERROR | ORPHANED).
    // On a COMPLETED row it carries the single advisory member, USAGE_POST_FAILED:
    // the diagnosis SUCCEEDED and its result is durable, but svc's usage post to
    // token-svc did not land, so that spend has no usage_event behind it. Reading
    // this column as "the row failed" would misreport a completed diagnosis.
    //
    // The reuse is deliberate — the alternative was a dedicated column for a marker
    // no surface currently renders — and svc keeps the two uses from colliding by
    // writing the advisory under a `status = COMPLETED` guard, so it can neither
    // invent a failure nor overwrite a real one. The producing vocabulary lives in
    // svc `flow-diagnosis/services/diagnosisJob.service.ts` (`DiagnosisFailReason`).
    failReason;
    summary;
    markdown;
    model;
    inputTokens;
    outputTokens;
    costUsd;
    standardFields;
};
__decorate([
    ApiProperty({ description: 'Unique flow-diagnosis identifier', example: '6f2c7e1a-7b1d-4e1d-9f2e-2a8b1c4d6e10', type: String, format: 'uuid' }),
    PrimaryUuidV7Column(),
    __metadata("design:type", String)
], FlowDiagnosis.prototype, "diagnosisId", void 0);
__decorate([
    BeforeInsert(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], FlowDiagnosis.prototype, "ensureId", null);
__decorate([
    ApiProperty({ description: 'Owning organization id', example: '11111111-1111-1111-1111-111111111111', type: String, format: 'uuid' }),
    Column({ type: 'uuid' }),
    __metadata("design:type", String)
], FlowDiagnosis.prototype, "organizationId", void 0);
__decorate([
    ApiProperty({ description: 'Owning organization (relation)', type: () => Organization }),
    ManyToOne(() => Organization, { nullable: false }),
    JoinColumn({ name: 'organizationId', referencedColumnName: 'organizationId' }),
    __metadata("design:type", Object)
], FlowDiagnosis.prototype, "organization", void 0);
__decorate([
    ApiProperty({ description: 'Flow this diagnosis belongs to', example: '6f2c7e1a-7b1d-4e1d-9f2e-2a8b1c4d6e10', type: String, format: 'uuid' }),
    Column({ type: 'uuid' }),
    __metadata("design:type", String)
], FlowDiagnosis.prototype, "flowId", void 0);
__decorate([
    ApiProperty({ description: 'Failed/timed-out run that triggered this diagnosis', example: '6f2c7e1a-7b1d-4e1d-9f2e-2a8b1c4d6e10', type: String, format: 'uuid' }),
    Column({ type: 'uuid' }),
    __metadata("design:type", String)
], FlowDiagnosis.prototype, "flowRunId", void 0);
__decorate([
    ApiPropertyOptional({ description: 'FlowVersion executed by flowRunId; null if it could not be resolved', example: null, type: String, format: 'uuid', nullable: true }),
    Column({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], FlowDiagnosis.prototype, "flowVersionId", void 0);
__decorate([
    ApiProperty({ description: 'Normalized signature of the triggering failure, used for cooldown + same-error de-duplication', example: 'http.request:ETIMEDOUT', type: String }),
    Column({ type: 'text' }),
    __metadata("design:type", String)
], FlowDiagnosis.prototype, "errorSignature", void 0);
__decorate([
    ApiProperty({ description: 'Diagnosis lifecycle status', enum: FlowDiagnosisStatusENUM, enumName: 'FlowDiagnosisStatusENUM', example: FlowDiagnosisStatusENUM.PENDING }),
    Column({ type: 'enum', enum: FlowDiagnosisStatusENUM, enumName: 'flow_diagnosis_status_enum', default: FlowDiagnosisStatusENUM.PENDING }),
    __metadata("design:type", String)
], FlowDiagnosis.prototype, "status", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Terminal reason when status is FAILED (LLM_ERROR | LLM_TIMEOUT | CONTEXT_ERROR | ORPHANED); on a COMPLETED row, the advisory marker USAGE_POST_FAILED, meaning the diagnosis succeeded but its usage post to token-svc did not. Always interpret alongside status. Null otherwise.',
        example: null,
        type: String,
        nullable: true,
    }),
    Column({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], FlowDiagnosis.prototype, "failReason", void 0);
__decorate([
    ApiPropertyOptional({ description: 'One-line human-readable summary of the diagnosis', example: null, type: String, nullable: true }),
    Column({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], FlowDiagnosis.prototype, "summary", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Full diagnosis body as Markdown', example: null, type: String, nullable: true }),
    Column({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], FlowDiagnosis.prototype, "markdown", void 0);
__decorate([
    ApiPropertyOptional({ description: 'LLM model identifier used to produce this diagnosis', example: null, type: String, nullable: true }),
    Column({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], FlowDiagnosis.prototype, "model", void 0);
__decorate([
    ApiPropertyOptional({ description: 'LLM input tokens consumed producing this diagnosis. pg-bigint serialized as string.', example: null, type: String, nullable: true }),
    Column({ type: 'bigint', nullable: true }),
    __metadata("design:type", Object)
], FlowDiagnosis.prototype, "inputTokens", void 0);
__decorate([
    ApiPropertyOptional({ description: 'LLM output tokens produced for this diagnosis. pg-bigint serialized as string.', example: null, type: String, nullable: true }),
    Column({ type: 'bigint', nullable: true }),
    __metadata("design:type", Object)
], FlowDiagnosis.prototype, "outputTokens", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Flux-credit billed cost in USD for this diagnosis', example: null, type: String, nullable: true }),
    Column({ type: 'numeric', precision: 12, scale: 6, nullable: true }),
    __metadata("design:type", Object)
], FlowDiagnosis.prototype, "costUsd", void 0);
__decorate([
    Column(() => StandardFields, { prefix: false }),
    __metadata("design:type", StandardFields)
], FlowDiagnosis.prototype, "standardFields", void 0);
FlowDiagnosis = __decorate([
    Index(['organizationId', 'flowId', 'standardFields.createdDate']),
    Index(['organizationId', 'flowRunId']),
    Entity('flow_diagnoses')
], FlowDiagnosis);
export { FlowDiagnosis };
