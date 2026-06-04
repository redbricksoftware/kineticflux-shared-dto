import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { DestinationKindENUM } from '../../shared/enums/destination-kind.enum.js';

/**
 * Read-side DTO for a single `RunArtifact` row.
 *
 * The `signedUrl` field is populated for S3 artifacts on every GET — svc
 * re-mints a short-lived signed URL (15 min TTL or time-until-expiresAt).
 * For SFTP and LOCAL_FS destinations there is no retrievable URL, so this
 * field is null and the UI shows a "copy path" affordance instead.
 *
 * See: `meta/docs/superpowers/specs/2026-05-08-artifact-storage-design.md` §6.1, §7
 */
export class RunArtifactResponseDTO {
  @ApiProperty({
    description: 'Artifact primary key (UUID v7).',
    example: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
    type: String,
    format: 'uuid',
  })
  runArtifactId!: string;

  @ApiProperty({
    description: 'Owning organization id.',
    example: '11111111-2222-3333-4444-555555555555',
    type: String,
    format: 'uuid',
  })
  organizationId!: string;

  @ApiProperty({
    description: 'FK to the FlowRun that produced this artifact.',
    example: '6f2c7e1a-7b1d-4e1d-9f2e-2a8b1c4d6e10',
    type: String,
    format: 'uuid',
  })
  flowRunId!: string;

  @ApiProperty({
    description: 'Graph vertex id of the producing component.',
    example: 'vertex-record-artifact-1',
    type: String,
  })
  vertexId!: string;

  @ApiProperty({
    description: 'Storage backend kind.',
    enum: DestinationKindENUM,
    enumName: 'DestinationKindENUM',
    example: DestinationKindENUM.S3,
  })
  destinationKind!: DestinationKindENUM;

  @ApiProperty({
    description:
      'Denormalized destination snapshot. Shape varies by destinationKind.',
    type: 'object',
    additionalProperties: true,
  })
  destinationRef!: Record<string, unknown>;

  @ApiProperty({
    description: 'User-facing display name.',
    example: 'orders-2026-05-08.csv',
    type: String,
  })
  filename!: string;

  @ApiProperty({
    description: 'MIME type.',
    example: 'text/csv',
    type: String,
  })
  mimeType!: string;

  @ApiProperty({
    description:
      'Total bytes written to the destination. Postgres bigint serialized as a decimal string ' +
      '(precision-safe — values above Number.MAX_SAFE_INTEGER are preserved exactly). ' +
      'Consumers should parse with BigInt() when arithmetic is needed.',
    example: '204800',
    type: String,
  })
  sizeBytes!: string;

  @ApiProperty({
    description: 'SHA-256 hex checksum (lowercase, 64 chars).',
    example: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
    type: String,
  })
  checksum!: string;

  @ApiProperty({
    description: 'When the artifact row was created.',
    example: '2026-05-08T13:24:00.000Z',
    type: String,
    format: 'date-time',
  })
  createdAt!: Date;

  @ApiPropertyOptional({
    description:
      'When the artifact expires. S3 only; null for SFTP and LOCAL_FS rows. ' +
      'The daily retention sweep deletes the S3 object and this row after this timestamp.',
    example: '2026-05-09T13:24:00.000Z',
    type: String,
    format: 'date-time',
    nullable: true,
  })
  expiresAt!: Date | null;

  @ApiPropertyOptional({
    description: 'Component-supplied metadata (row count, page count, etc.).',
    type: 'object',
    additionalProperties: true,
    nullable: true,
  })
  metadataJson!: Record<string, unknown> | null;

  @ApiPropertyOptional({
    description:
      'Pre-signed S3 download URL. Re-minted on every GET with a 15-minute TTL ' +
      '(or min(15 min, time-until-expiresAt) if the row is close to expiry). ' +
      'Null for SFTP and LOCAL_FS destinations — those backends do not support signed URLs.',
    example: 'https://bucket.s3.amazonaws.com/key?X-Amz-Signature=...',
    type: String,
    nullable: true,
  })
  signedUrl!: string | null;
}
