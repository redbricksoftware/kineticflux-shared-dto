import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  BeforeInsert,
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  Relation,
} from 'typeorm';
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
@Index(['organizationId', 'flowId', 'standardFields.createdDate'])
@Index(['organizationId', 'flowRunId'])
@Entity('flow_diagnoses')
export class FlowDiagnosis {
  @ApiProperty({ description: 'Unique flow-diagnosis identifier', example: '6f2c7e1a-7b1d-4e1d-9f2e-2a8b1c4d6e10', type: String, format: 'uuid' })
  @PrimaryUuidV7Column()
  diagnosisId!: string;

  @BeforeInsert()
  ensureId() {
    if (!this.diagnosisId) {
      this.diagnosisId = uuidv7();
    }
  }

  @ApiProperty({ description: 'Owning organization id', example: '11111111-1111-1111-1111-111111111111', type: String, format: 'uuid' })
  @Column({ type: 'uuid' })
  organizationId!: string;

  @ApiProperty({ description: 'Owning organization (relation)', type: () => Organization })
  @ManyToOne(() => Organization, { nullable: false })
  @JoinColumn({ name: 'organizationId', referencedColumnName: 'organizationId' })
  organization!: Relation<Organization>;

  @ApiProperty({ description: 'Flow this diagnosis belongs to', example: '6f2c7e1a-7b1d-4e1d-9f2e-2a8b1c4d6e10', type: String, format: 'uuid' })
  @Column({ type: 'uuid' })
  flowId!: string;

  @ApiProperty({ description: 'Failed/timed-out run that triggered this diagnosis', example: '6f2c7e1a-7b1d-4e1d-9f2e-2a8b1c4d6e10', type: String, format: 'uuid' })
  @Column({ type: 'uuid' })
  flowRunId!: string;

  @ApiPropertyOptional({ description: 'FlowVersion executed by flowRunId; null if it could not be resolved', example: null, type: String, format: 'uuid', nullable: true })
  @Column({ type: 'uuid', nullable: true })
  flowVersionId!: string | null;

  @ApiProperty({ description: 'Normalized signature of the triggering failure, used for cooldown + same-error de-duplication', example: 'http.request:ETIMEDOUT', type: String })
  @Column({ type: 'text' })
  errorSignature!: string;

  @ApiProperty({ description: 'Diagnosis lifecycle status', enum: FlowDiagnosisStatusENUM, enumName: 'FlowDiagnosisStatusENUM', example: FlowDiagnosisStatusENUM.PENDING })
  @Column({ type: 'enum', enum: FlowDiagnosisStatusENUM, enumName: 'flow_diagnosis_status_enum', default: FlowDiagnosisStatusENUM.PENDING })
  status!: FlowDiagnosisStatusENUM;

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
  @ApiPropertyOptional({
    description: 'Terminal reason when status is FAILED (LLM_ERROR | LLM_TIMEOUT | CONTEXT_ERROR | ORPHANED); on a COMPLETED row, the advisory marker USAGE_POST_FAILED, meaning the diagnosis succeeded but its usage post to token-svc did not. Always interpret alongside status. Null otherwise.',
    example: null,
    type: String,
    nullable: true,
  })
  @Column({ type: 'text', nullable: true })
  failReason!: string | null;

  @ApiPropertyOptional({ description: 'One-line human-readable summary of the diagnosis', example: null, type: String, nullable: true })
  @Column({ type: 'text', nullable: true })
  summary!: string | null;

  @ApiPropertyOptional({ description: 'Full diagnosis body as Markdown', example: null, type: String, nullable: true })
  @Column({ type: 'text', nullable: true })
  markdown!: string | null;

  @ApiPropertyOptional({ description: 'LLM model identifier used to produce this diagnosis', example: null, type: String, nullable: true })
  @Column({ type: 'text', nullable: true })
  model!: string | null;

  @ApiPropertyOptional({ description: 'LLM input tokens consumed producing this diagnosis. pg-bigint serialized as string.', example: null, type: String, nullable: true })
  @Column({ type: 'bigint', nullable: true })
  inputTokens!: string | null;

  @ApiPropertyOptional({ description: 'LLM output tokens produced for this diagnosis. pg-bigint serialized as string.', example: null, type: String, nullable: true })
  @Column({ type: 'bigint', nullable: true })
  outputTokens!: string | null;

  @ApiPropertyOptional({ description: 'Flux-credit billed cost in USD for this diagnosis', example: null, type: String, nullable: true })
  @Column({ type: 'numeric', precision: 12, scale: 6, nullable: true })
  costUsd!: string | null;

  @Column(() => StandardFields, { prefix: false })
  standardFields!: StandardFields;
}
