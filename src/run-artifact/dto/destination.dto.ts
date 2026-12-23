import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsIn,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUUID,
  Max,
  Min,
  ValidateNested,
  isUUID,
  registerDecorator,
  ValidationArguments,
  ValidationOptions,
} from 'class-validator';
import { DestinationKindENUM } from '../../shared/enums/destination-kind.enum.js';

// ---------------------------------------------------------------------------
// Discriminated sub-DTOs
// ---------------------------------------------------------------------------

/** How long the file of an artifact can be kept: a second to 30 days. For the runner and the save check too. (shared-dto-011-02) */
export const MIN_ARTIFACT_EXPIRY_SECONDS = 1;
export const MAX_ARTIFACT_EXPIRY_SECONDS = 2_592_000;

export class S3DestinationDTO {
  @ApiProperty({
    description: 'Discriminator. Must be "S3".',
    enum: ['S3'],
    example: 'S3',
    type: String,
  })
  @IsIn([DestinationKindENUM.S3])
  kind!: 'S3';

  @ApiProperty({
    description:
      'FK to the ConnectorInstance that holds S3 credentials (access key, secret, bucket, region).',
    example: '6f1e2d3c-4b5a-4c6d-8e7f-0a1b2c3d4e5f',
    type: String,
    format: 'uuid',
  })
  @IsUUID()
  connectorInstanceId!: string;

  @ApiProperty({
    description:
      'Object key relative to the bucket configured on the ConnectorInstance. ' +
      'May contain ${flowRunId}/${timestamp}/${vertexId} template variables.',
    example: 'exports/${flowRunId}/output.csv',
    type: String,
  })
  @IsString()
  @IsNotEmpty()
  bucketKey!: string;

  @ApiPropertyOptional({
    description:
      'Row expiresAt window in seconds. Defaults to 86400 (24 h). Max 2592000 (30 d). ' +
      'Also used as the signed-URL TTL when the row is fresh.',
    example: 86400,
    type: Number,
    minimum: MIN_ARTIFACT_EXPIRY_SECONDS,
    maximum: MAX_ARTIFACT_EXPIRY_SECONDS,
    nullable: true,
  })
  @IsOptional()
  @IsInt()
  @Min(MIN_ARTIFACT_EXPIRY_SECONDS)
  @Max(MAX_ARTIFACT_EXPIRY_SECONDS)
  expirySeconds?: number;
}

export class SftpDestinationDTO {
  @ApiProperty({
    description: 'Discriminator. Must be "SFTP".',
    enum: ['SFTP'],
    example: 'SFTP',
    type: String,
  })
  @IsIn([DestinationKindENUM.SFTP])
  kind!: 'SFTP';

  @ApiProperty({
    description:
      'FK to the ConnectorInstance that holds SFTP credentials (host, port, username, private key).',
    example: '6f1e2d3c-4b5a-4c6d-8e7f-0a1b2c3d4e5f',
    type: String,
    format: 'uuid',
  })
  @IsUUID()
  connectorInstanceId!: string;

  @ApiProperty({
    description:
      'Absolute path on the SFTP server. May contain ${flowRunId}/${timestamp}/${vertexId} template variables.',
    example: '/inbox/exports/orders-2026-05-08.csv',
    type: String,
  })
  @IsString()
  @IsNotEmpty()
  remotePath!: string;
}

export class LocalFsDestinationDTO {
  @ApiProperty({
    description: 'Discriminator. Must be "LOCAL_FS".',
    enum: ['LOCAL_FS'],
    example: 'LOCAL_FS',
    type: String,
  })
  @IsIn([DestinationKindENUM.LOCAL_FS])
  kind!: 'LOCAL_FS';

  @ApiProperty({
    description:
      'Absolute filesystem path on the runner host. Must be within the runner\'s ARTIFACT_LOCALFS_ALLOWED_ROOTS allow-list. ' +
      'Must not contain ".." segments. May contain ${flowRunId}/${timestamp}/${vertexId} template variables.',
    example: '/var/exports/orders-2026-05-08.csv',
    type: String,
  })
  @IsString()
  @IsNotEmpty()
  path!: string;
}

// ---------------------------------------------------------------------------
// Union type (TypeScript side — used by engine and web type imports)
// ---------------------------------------------------------------------------

export type Destination =
  | { kind: 'S3'; connectorInstanceId: string; bucketKey: string; expirySeconds?: number }
  | { kind: 'SFTP'; connectorInstanceId: string; remotePath: string }
  | { kind: 'LOCAL_FS'; path: string };

// ---------------------------------------------------------------------------
// Phase gate — single source of truth shared by DestinationDTO and
// validateDestinationValue() so the two representations cannot diverge.
// ---------------------------------------------------------------------------

/**
 * PHASE 1 RESTRICTION: only `kind === 'S3'` is accepted.
 *
 * To enable SFTP in Phase 2: remove the SFTP entry here.
 * To enable LOCAL_FS in Phase 3: remove the LOCAL_FS entry here.
 *
 * Every runtime surface that can observe a `Destination`'s `kind` — the
 * `@IsDestination()` gate (via `validateDestinationValue`) AND `DestinationDTO`
 * (via `@IsPhase1AllowedDestinationKind()` below) — consults this SAME set, so a
 * future consumer wiring `@ValidateNested(DestinationDTO)` cannot silently
 * reopen the phase gate by going around `@IsDestination()`.
 *
 * See: `meta/docs/superpowers/specs/2026-05-08-artifact-storage-design.md` §13.2
 */
const PHASE_1_UNSUPPORTED_KINDS = new Set<string>([
  DestinationKindENUM.SFTP,
  DestinationKindENUM.LOCAL_FS,
]);

/**
 * Class-validator constraint: rejects any `destination.kind` not yet allowed by
 * `PHASE_1_UNSUPPORTED_KINDS`. Applied to `DestinationDTO.destination` itself (not just
 * to `CreateRunArtifactDTO.destination` via `@IsDestination()`) so `DestinationDTO` can
 * never become a phase-gate bypass — see the doc comment on `DestinationDTO` below.
 */
function IsPhase1AllowedDestinationKind(validationOptions?: ValidationOptions) {
  return function (object: object, propertyName: string) {
    registerDecorator({
      name: 'IsPhase1AllowedDestinationKind',
      target: (object as { constructor: new (...args: unknown[]) => unknown }).constructor,
      propertyName,
      options: validationOptions,
      constraints: [],
      validator: {
        validate(value: unknown, args: ValidationArguments) {
          const kind = (value as { kind?: unknown } | null | undefined)?.kind;
          if (typeof kind === 'string' && PHASE_1_UNSUPPORTED_KINDS.has(kind)) {
            args.constraints[0] = `destination kind '${kind}' is not supported in Phase 1`;
            return false;
          }
          return true;
        },
        defaultMessage(args?: ValidationArguments) {
          return (args?.constraints?.[0] as string | undefined) ?? 'destination kind is not supported in Phase 1';
        },
      },
    });
  };
}

// ---------------------------------------------------------------------------
// DestinationDTO — class-validator discriminated union wrapper
// ---------------------------------------------------------------------------

/**
 * Swagger schema shell for the `Destination` union.
 *
 * NOT the runtime gate. `@IsDestination()` on `CreateRunArtifactDTO.destination` (see
 * that file) is the canonical, sole and sufficient structural + phase-gate validator for
 * the runner→svc write boundary; a discriminated `@ValidateNested` approach would
 * duplicate that logic and could diverge. `DestinationDTO` exists so `oneOf` Swagger refs
 * have a class to point at, and so any *future* consumer that does reach for
 * `@ValidateNested(DestinationDTO)` still gets the Phase 1 gate for free (via
 * `@IsPhase1AllowedDestinationKind()` below, sharing `PHASE_1_UNSUPPORTED_KINDS` with
 * `validateDestinationValue()`) rather than silently accepting SFTP/LOCAL_FS.
 *
 * class-transformer's `@Type` discriminator config maps the `kind` literal to
 * the correct sub-DTO so `@ValidateNested` resolves properly.
 */
export class DestinationDTO {
  @ApiProperty({
    description: 'Destination union. Discriminated by `kind` (S3 | SFTP | LOCAL_FS).',
    oneOf: [
      { $ref: '#/components/schemas/S3DestinationDTO' },
      { $ref: '#/components/schemas/SftpDestinationDTO' },
      { $ref: '#/components/schemas/LocalFsDestinationDTO' },
    ],
  })
  @ValidateNested()
  @IsPhase1AllowedDestinationKind()
  @Type(() => Object, {
    discriminator: {
      property: 'kind',
      subTypes: [
        { value: S3DestinationDTO, name: DestinationKindENUM.S3 },
        { value: SftpDestinationDTO, name: DestinationKindENUM.SFTP },
        { value: LocalFsDestinationDTO, name: DestinationKindENUM.LOCAL_FS },
      ],
    },
    keepDiscriminatorProperty: true,
  })
  destination!: S3DestinationDTO | SftpDestinationDTO | LocalFsDestinationDTO;
}

// ---------------------------------------------------------------------------
// IsDestination custom class-validator decorator
// ---------------------------------------------------------------------------

/**
 * Per-kind structural invariants, independent of the Phase 1 gate.
 *
 * Mirrors the sub-DTOs' own class-validator decorators exactly:
 * - `S3DestinationDTO`: `bucketKey` non-empty string; `expirySeconds`, if present,
 *   an integer in `[1, 2592000]`.
 * - `SftpDestinationDTO`: `remotePath` non-empty string.
 * - `LocalFsDestinationDTO`: `path` non-empty string; `connectorInstanceId` absent.
 *
 * Exported (in addition to being used internally by `validateDestinationValue`) so kinds
 * that are currently Phase-1-gated — e.g. SFTP — and therefore unreachable through the
 * public `@IsDestination()` / `DestinationDTO` surfaces can still be unit-tested directly.
 */
export function validateDestinationShape(
  dest: Record<string, unknown>,
  kind: DestinationKindENUM,
): string | true {
  const { connectorInstanceId } = dest;

  if (kind === DestinationKindENUM.LOCAL_FS) {
    // LOCAL_FS: connectorInstanceId must be absent (no credentials object needed).
    if (connectorInstanceId !== undefined) {
      return 'destination.connectorInstanceId must not be present for LOCAL_FS destinations';
    }
    if (!dest['path'] || typeof dest['path'] !== 'string') {
      return 'destination.path is required and must be a string for LOCAL_FS destinations';
    }
    return true;
  }

  // S3 | SFTP: connectorInstanceId must be a valid UUID (same semantics as @IsUUID()).
  if (!connectorInstanceId || typeof connectorInstanceId !== 'string') {
    return `destination.connectorInstanceId is required for ${kind} destinations`;
  }
  if (!isUUID(connectorInstanceId)) {
    return 'destination.connectorInstanceId must be a valid UUID';
  }

  if (kind === DestinationKindENUM.S3) {
    // Mirrors S3DestinationDTO's @IsString/@IsNotEmpty bucketKey and
    // @IsOptional/@IsInt/@Min(1)/@Max(2592000) expirySeconds.
    const { bucketKey, expirySeconds } = dest;
    if (!bucketKey || typeof bucketKey !== 'string') {
      return 'destination.bucketKey is required and must be a non-empty string for S3 destinations';
    }
    if (expirySeconds !== undefined) {
      if (typeof expirySeconds !== 'number' || !Number.isInteger(expirySeconds)) {
        return 'destination.expirySeconds must be an integer for S3 destinations';
      }
      if (expirySeconds < MIN_ARTIFACT_EXPIRY_SECONDS || expirySeconds > MAX_ARTIFACT_EXPIRY_SECONDS) {
        return `destination.expirySeconds must be between ${MIN_ARTIFACT_EXPIRY_SECONDS} and ${MAX_ARTIFACT_EXPIRY_SECONDS} for S3 destinations`;
      }
    }
    return true;
  }

  // SFTP — mirrors SftpDestinationDTO's @IsString/@IsNotEmpty remotePath.
  // Latent: SFTP is Phase-1-gated in validateDestinationValue() below, so this branch is
  // only reachable directly (see validateDestinationShape's doc comment) until Phase 2.
  const { remotePath } = dest;
  if (!remotePath || typeof remotePath !== 'string') {
    return 'destination.remotePath is required and must be a non-empty string for SFTP destinations';
  }
  return true;
}

function validateDestinationValue(value: unknown): string | true {
  if (value === null || value === undefined) {
    return 'destination is required';
  }

  if (typeof value !== 'object' || Array.isArray(value)) {
    return 'destination must be an object';
  }

  const dest = value as Record<string, unknown>;
  const { kind } = dest;

  if (!kind || typeof kind !== 'string') {
    return 'destination.kind is required and must be a string';
  }

  // Phase 1 gate: reject kinds that are not yet implemented.
  if (PHASE_1_UNSUPPORTED_KINDS.has(kind)) {
    return `destination kind '${kind}' is not supported in Phase 1`;
  }

  if (!Object.values(DestinationKindENUM).includes(kind as DestinationKindENUM)) {
    return `destination.kind must be one of: ${Object.values(DestinationKindENUM).join(', ')}`;
  }

  // Structural invariants per kind (bucketKey/expirySeconds, remotePath, path, UUIDs — F1).
  return validateDestinationShape(dest, kind as DestinationKindENUM);
}

/**
 * Decorator factory.
 *
 * Usage:
 * ```ts
 * class CreateArtifactDTO {
 *   @IsDestination()
 *   destination: Destination;
 * }
 * ```
 */
export function IsDestination(validationOptions?: ValidationOptions) {
  return function (object: object, propertyName: string) {
    registerDecorator({
      name: 'IsDestination',
      target: (object as { constructor: new (...args: unknown[]) => unknown }).constructor,
      propertyName,
      options: validationOptions,
      constraints: [],
      validator: {
        validate(value: unknown, args: ValidationArguments) {
          const result = validateDestinationValue(value);
          if (result !== true) {
            // Stash the specific reason so defaultMessage() (below) can surface it instead
            // of a generic constant — F3. Safe: class-validator invokes defaultMessage()
            // synchronously, immediately after a failing validate() call, before this
            // decorator's shared `constraints` array can be reused by another validation.
            args.constraints[0] = result;
            return false;
          }
          return true;
        },
        defaultMessage(args?: ValidationArguments) {
          return (args?.constraints?.[0] as string | undefined) ?? 'destination is invalid';
        },
      },
    });
  };
}
