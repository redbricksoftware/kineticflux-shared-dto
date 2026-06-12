import { ApiProperty } from '@nestjs/swagger';
import {
  ArrayMaxSize,
  ArrayMinSize,
  IsArray,
  IsUUID,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';

/**
 * One placeholder→real-id substitution. The runner's artifact-store emits a
 * placeholder UUID in vertex outputs before the artifact metadata POST; svc
 * returns the real `runArtifactId` once the row is created. This pair lets svc
 * swap the placeholder for the real id in the persisted `FlowRun.result`.
 */
export class ArtifactSubstitutionDTO {
  @ApiProperty({
    description: 'Engine-generated placeholder UUID that appears in FlowRun.result.',
    example: '019e4c58-96b3-7104-baf5-ce998faaa507',
    type: String,
    format: 'uuid',
  })
  @IsUUID()
  placeholderId!: string;

  @ApiProperty({
    description: 'Real RunArtifact PK to substitute for the placeholder.',
    example: '6f2c7e1a-7b1d-4e1d-9f2e-2a8b1c4d6e10',
    type: String,
    format: 'uuid',
  })
  @IsUUID()
  runArtifactId!: string;
}

/**
 * Internal-endpoint body for `POST /internal/runs/:flowRunId/reconcile-artifacts`.
 *
 * POSTed by the runner's artifact-retry-worker after it drains a fallback-queue
 * batch that the live POST-hook could not deliver before the run terminated. By
 * the time the retry succeeds, `FlowRun.result` has already been persisted WITH
 * the placeholder UUIDs; this body lets svc reconcile those placeholders to the
 * real `runArtifactId`s so API consumers never see dangling placeholders.
 *
 * Mirrors the create-run-artifact internal-write pattern: org is resolved
 * server-side from the FlowRun FK (svc-H2), never trusted from the body.
 *
 * See: 61-F1 (retry-path artifacts leave dangling placeholder UUIDs in
 * FlowRun.result).
 */
export class ReconcileArtifactsDTO {
  @ApiProperty({
    description: 'Placeholder→real-id substitutions to apply to FlowRun.result.',
    type: [ArtifactSubstitutionDTO],
  })
  @IsArray()
  @ArrayMinSize(1)
  // Upper bound mirrors the per-run artifact ceiling svc already enforces in
  // RunArtifactService.listForRun, so a malicious/buggy runner can't ship an
  // unbounded substitutions array. A DTO cannot import a svc constant, so the
  // number is hardcoded — keep in sync with svc MAX_LIST_FOR_RUN.
  @ArrayMaxSize(200)
  @ValidateNested({ each: true })
  @Type(() => ArtifactSubstitutionDTO)
  substitutions!: ArtifactSubstitutionDTO[];
}
