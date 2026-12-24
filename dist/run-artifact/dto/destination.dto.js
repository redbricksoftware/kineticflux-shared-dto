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
import { Type } from 'class-transformer';
import { IsIn, IsInt, IsNotEmpty, IsOptional, IsString, IsUUID, Max, Min, ValidateNested, isUUID, registerDecorator, } from 'class-validator';
import { DestinationKindENUM } from '../../shared/enums/destination-kind.enum.js';
// ---------------------------------------------------------------------------
// Discriminated sub-DTOs
// ---------------------------------------------------------------------------
/** How long the file of an artifact can be kept: a second to 30 days. For the runner and the save check too. (shared-dto-011-02) */
export const MIN_ARTIFACT_EXPIRY_SECONDS = 1;
export const MAX_ARTIFACT_EXPIRY_SECONDS = 2_592_000;
export class S3DestinationDTO {
    kind;
    connectorInstanceId;
    bucketKey;
    expirySeconds;
}
__decorate([
    ApiProperty({
        description: 'Discriminator. Must be "S3".',
        enum: ['S3'],
        example: 'S3',
        type: String,
    }),
    IsIn([DestinationKindENUM.S3]),
    __metadata("design:type", String)
], S3DestinationDTO.prototype, "kind", void 0);
__decorate([
    ApiProperty({
        description: 'FK to the ConnectorInstance that holds S3 credentials (access key, secret, bucket, region).',
        example: '6f1e2d3c-4b5a-4c6d-8e7f-0a1b2c3d4e5f',
        type: String,
        format: 'uuid',
    }),
    IsUUID(),
    __metadata("design:type", String)
], S3DestinationDTO.prototype, "connectorInstanceId", void 0);
__decorate([
    ApiProperty({
        description: 'Object key relative to the bucket configured on the ConnectorInstance. ' +
            'May contain ${flowRunId}/${timestamp}/${vertexId} template variables.',
        example: 'exports/${flowRunId}/output.csv',
        type: String,
    }),
    IsString(),
    IsNotEmpty(),
    __metadata("design:type", String)
], S3DestinationDTO.prototype, "bucketKey", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Row expiresAt window in seconds. Defaults to 86400 (24 h). Max 2592000 (30 d). ' +
            'Also used as the signed-URL TTL when the row is fresh.',
        example: 86400,
        type: Number,
        minimum: MIN_ARTIFACT_EXPIRY_SECONDS,
        maximum: MAX_ARTIFACT_EXPIRY_SECONDS,
        nullable: true,
    }),
    IsOptional(),
    IsInt(),
    Min(MIN_ARTIFACT_EXPIRY_SECONDS),
    Max(MAX_ARTIFACT_EXPIRY_SECONDS),
    __metadata("design:type", Number)
], S3DestinationDTO.prototype, "expirySeconds", void 0);
export class SftpDestinationDTO {
    kind;
    connectorInstanceId;
    remotePath;
}
__decorate([
    ApiProperty({
        description: 'Discriminator. Must be "SFTP".',
        enum: ['SFTP'],
        example: 'SFTP',
        type: String,
    }),
    IsIn([DestinationKindENUM.SFTP]),
    __metadata("design:type", String)
], SftpDestinationDTO.prototype, "kind", void 0);
__decorate([
    ApiProperty({
        description: 'FK to the ConnectorInstance that holds SFTP credentials (host, port, username, private key).',
        example: '6f1e2d3c-4b5a-4c6d-8e7f-0a1b2c3d4e5f',
        type: String,
        format: 'uuid',
    }),
    IsUUID(),
    __metadata("design:type", String)
], SftpDestinationDTO.prototype, "connectorInstanceId", void 0);
__decorate([
    ApiProperty({
        description: 'Absolute path on the SFTP server. May contain ${flowRunId}/${timestamp}/${vertexId} template variables.',
        example: '/inbox/exports/orders-2026-05-08.csv',
        type: String,
    }),
    IsString(),
    IsNotEmpty(),
    __metadata("design:type", String)
], SftpDestinationDTO.prototype, "remotePath", void 0);
export class LocalFsDestinationDTO {
    kind;
    path;
}
__decorate([
    ApiProperty({
        description: 'Discriminator. Must be "LOCAL_FS".',
        enum: ['LOCAL_FS'],
        example: 'LOCAL_FS',
        type: String,
    }),
    IsIn([DestinationKindENUM.LOCAL_FS]),
    __metadata("design:type", String)
], LocalFsDestinationDTO.prototype, "kind", void 0);
__decorate([
    ApiProperty({
        description: 'Absolute filesystem path on the runner host. Must be within the runner\'s ARTIFACT_LOCALFS_ALLOWED_ROOTS allow-list. ' +
            'Must not contain ".." segments. May contain ${flowRunId}/${timestamp}/${vertexId} template variables.',
        example: '/var/exports/orders-2026-05-08.csv',
        type: String,
    }),
    IsString(),
    IsNotEmpty(),
    __metadata("design:type", String)
], LocalFsDestinationDTO.prototype, "path", void 0);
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
const PHASE_1_UNSUPPORTED_KINDS = new Set([
    DestinationKindENUM.SFTP,
    DestinationKindENUM.LOCAL_FS,
]);
/**
 * Class-validator constraint: rejects any `destination.kind` not yet allowed by
 * `PHASE_1_UNSUPPORTED_KINDS`. Applied to `DestinationDTO.destination` itself (not just
 * to `CreateRunArtifactDTO.destination` via `@IsDestination()`) so `DestinationDTO` can
 * never become a phase-gate bypass — see the doc comment on `DestinationDTO` below.
 */
function IsPhase1AllowedDestinationKind(validationOptions) {
    return function (object, propertyName) {
        registerDecorator({
            name: 'IsPhase1AllowedDestinationKind',
            target: object.constructor,
            propertyName,
            options: validationOptions,
            constraints: [],
            validator: {
                validate(value, args) {
                    const kind = value?.kind;
                    if (typeof kind === 'string' && PHASE_1_UNSUPPORTED_KINDS.has(kind)) {
                        args.constraints[0] = `destination kind '${kind}' is not supported in Phase 1`;
                        return false;
                    }
                    return true;
                },
                defaultMessage(args) {
                    return args?.constraints?.[0] ?? 'destination kind is not supported in Phase 1';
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
    destination;
}
__decorate([
    ApiProperty({
        description: 'Destination union. Discriminated by `kind` (S3 | SFTP | LOCAL_FS).',
        oneOf: [
            { $ref: '#/components/schemas/S3DestinationDTO' },
            { $ref: '#/components/schemas/SftpDestinationDTO' },
            { $ref: '#/components/schemas/LocalFsDestinationDTO' },
        ],
    }),
    ValidateNested(),
    IsPhase1AllowedDestinationKind(),
    Type(() => Object, {
        discriminator: {
            property: 'kind',
            subTypes: [
                { value: S3DestinationDTO, name: DestinationKindENUM.S3 },
                { value: SftpDestinationDTO, name: DestinationKindENUM.SFTP },
                { value: LocalFsDestinationDTO, name: DestinationKindENUM.LOCAL_FS },
            ],
        },
        keepDiscriminatorProperty: true,
    }),
    __metadata("design:type", Object)
], DestinationDTO.prototype, "destination", void 0);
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
export function validateDestinationShape(dest, kind) {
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
function validateDestinationValue(value) {
    if (value === null || value === undefined) {
        return 'destination is required';
    }
    if (typeof value !== 'object' || Array.isArray(value)) {
        return 'destination must be an object';
    }
    const dest = value;
    const { kind } = dest;
    if (!kind || typeof kind !== 'string') {
        return 'destination.kind is required and must be a string';
    }
    // Phase 1 gate: reject kinds that are not yet implemented.
    if (PHASE_1_UNSUPPORTED_KINDS.has(kind)) {
        return `destination kind '${kind}' is not supported in Phase 1`;
    }
    if (!Object.values(DestinationKindENUM).includes(kind)) {
        return `destination.kind must be one of: ${Object.values(DestinationKindENUM).join(', ')}`;
    }
    // Structural invariants per kind (bucketKey/expirySeconds, remotePath, path, UUIDs — F1).
    return validateDestinationShape(dest, kind);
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
export function IsDestination(validationOptions) {
    return function (object, propertyName) {
        registerDecorator({
            name: 'IsDestination',
            target: object.constructor,
            propertyName,
            options: validationOptions,
            constraints: [],
            validator: {
                validate(value, args) {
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
                defaultMessage(args) {
                    return args?.constraints?.[0] ?? 'destination is invalid';
                },
            },
        });
    };
}
