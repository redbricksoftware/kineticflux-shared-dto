import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsDateString,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsObject,
  IsOptional,
  IsString,
  IsUUID,
  Max,
  MaxLength,
  Min,
} from 'class-validator';
import { DestinationKindENUM } from '../../shared/enums/destination-kind.enum.js';
import type { Destination } from './destination.dto.js';
import { IsDestination } from './destination.dto.js';
import { IsDestinationRef } from './destinationRef.validator.js';

/**
 * Internal-endpoint write body shape for runner → svc artifact metadata creation.
 *
 * POSTed to `POST /internal/runs/:flowRunId/artifacts` after the runner writes
 * bytes to the destination. svc creates the `RunArtifact` row(s) and returns
 * the real `runArtifactId`(s) so the runner can substitute the placeholder UUIDs
 * in vertex outputs.
 *
 * See: `meta/docs/superpowers/specs/2026-05-08-artifact-storage-design.md` §6.4
 */
export class CreateRunArtifactDTO {
  @ApiProperty({
    description: 'FK to the FlowRun that produced this artifact.',
    example: '6f2c7e1a-7b1d-4e1d-9f2e-2a8b1c4d6e10',
    type: String,
    format: 'uuid',
  })
  @IsUUID()
  flowRunId!: string;

  @ApiProperty({
    description:
      'The graph vertex id that produced this artifact. ' +
      'Author-assigned string from the flow DAG; NOT a UUID.',
    example: 'vertex-record-artifact-1',
    type: String,
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(64)
  vertexId!: string;

  @ApiProperty({
    description: 'Kind of destination where bytes were written.',
    enum: DestinationKindENUM,
    enumName: 'DestinationKindENUM',
    example: DestinationKindENUM.S3,
  })
  @IsEnum(DestinationKindENUM)
  destinationKind!: DestinationKindENUM;

  @ApiProperty({
    description:
      'Denormalized destination reference captured at write time so the row survives connector deletion. ' +
      'Shape varies by destinationKind: ' +
      'S3 → { bucketKey, bucket, region, endpoint?, expirySeconds? }; ' +
      'SFTP → { remotePath, host, port }; ' +
      'LOCAL_FS → { localPath, runnerId, hostname }.',
    type: 'object',
    additionalProperties: true,
    example: { bucketKey: 'exports/run-1/output.csv', bucket: 'acme-kf', region: 'us-east-1' },
  })
  // The reporter may be a customer-run agent, and svc later sends a signed DELETE
  // to what is recorded here, so the shape is closed (no unknown keys).
  @IsDestinationRef()
  destinationRef!: Record<string, unknown>;

  @ApiProperty({
    description:
      'Destination union value that the component used. ' +
      'Phase 1: only S3 destinations are accepted by the IsDestination validator.',
    type: 'object',
    additionalProperties: true,
    example: {
      kind: 'S3',
      connectorInstanceId: '6f1e2d3c-4b5a-4c6d-8e7f-0a1b2c3d4e5f',
      bucketKey: 'exports/${flowRunId}/output.csv',
    },
  })
  // @IsDestination() is the sole and sufficient structural gate for this field.
  // It validates: presence, object shape, a known `kind`, per-kind invariants
  // (UUID connectorInstanceId for S3/SFTP; path for LOCAL_FS), and the Phase 1
  // allow-list. A discriminated @ValidateNested approach would duplicate this
  // logic and could diverge; @IsDestination() is the canonical validator.
  @IsDestination()
  destination!: Destination;

  @ApiProperty({
    description: 'User-facing display name for the UI (not necessarily the S3 key leaf).',
    example: 'orders-2026-05-08.csv',
    type: String,
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  filename!: string;

  @ApiProperty({
    description: 'MIME type of the artifact.',
    example: 'text/csv',
    type: String,
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(127)
  mimeType!: string;

  @ApiProperty({
    description:
      'Total bytes written to the destination. Computed by the worker during streaming. ' +
      'Must be a safe integer (0 ≤ sizeBytes ≤ Number.MAX_SAFE_INTEGER = 2^53-1). ' +
      'Values larger than this cannot be represented exactly as a JS number; the runner ' +
      'must chunk or reject artifacts exceeding ~9 PB.',
    example: 204800,
    type: Number,
    minimum: 0,
    maximum: Number.MAX_SAFE_INTEGER,
  })
  @IsInt()
  @Min(0)
  @Max(Number.MAX_SAFE_INTEGER)
  sizeBytes!: number;

  @ApiProperty({
    description:
      'SHA-256 hex checksum of the artifact bytes, computed during streaming. Lowercase, 64 hex chars.',
    example: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
    type: String,
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(64)
  checksum!: string;

  @ApiPropertyOptional({
    description:
      'Component-supplied extra metadata (row count, page count, sourceFlowId, etc.). Capped at 8 KB at the application layer.',
    type: 'object',
    additionalProperties: true,
    example: { rowCount: 1024 },
    nullable: true,
  })
  @IsOptional()
  @IsObject()
  metadata?: Record<string, unknown>;

  @ApiPropertyOptional({
    description:
      'When this artifact row should be considered expired. ' +
      'Populated from Destination.expirySeconds at create time. S3 only; null for SFTP / LOCAL_FS.',
    example: '2026-05-09T13:00:00.000Z',
    type: String,
    format: 'date-time',
    nullable: true,
  })
  @IsOptional()
  @IsDateString()
  expiresAt?: string;
}
