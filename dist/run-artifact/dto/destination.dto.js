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
import { IsIn, IsInt, IsNotEmpty, IsOptional, IsString, IsUUID, Max, Min, ValidateNested, registerDecorator, } from 'class-validator';
import { DestinationKindENUM } from '../../shared/enums/destination-kind.enum.js';
// ---------------------------------------------------------------------------
// Discriminated sub-DTOs
// ---------------------------------------------------------------------------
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
        minimum: 1,
        maximum: 2592000,
        nullable: true,
    }),
    IsOptional(),
    IsInt(),
    Min(1),
    Max(2592000),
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
// DestinationDTO — class-validator discriminated union wrapper
// ---------------------------------------------------------------------------
/**
 * Top-level destination DTO used on every artifact-producing component input.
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
 * PHASE 1 RESTRICTION: only `kind === 'S3'` is accepted.
 *
 * To enable SFTP in Phase 2: remove the SFTP rejection branch below.
 * To enable LOCAL_FS in Phase 3: remove the LOCAL_FS rejection branch below.
 *
 * The rejection logic is concentrated in the `PHASE_1_UNSUPPORTED_KINDS` set so
 * a future phase only needs to remove a value from it.
 *
 * Additional invariants (enforced in all phases):
 * - `LOCAL_FS`: `connectorInstanceId` MUST be absent.
 * - `S3` | `SFTP`: `connectorInstanceId` MUST be a valid UUID.
 *
 * See: `meta/docs/superpowers/specs/2026-05-08-artifact-storage-design.md` §13.2
 */
// Phase gate: remove SFTP here for Phase 2, remove LOCAL_FS for Phase 3.
const PHASE_1_UNSUPPORTED_KINDS = new Set([
    DestinationKindENUM.SFTP,
    DestinationKindENUM.LOCAL_FS,
]);
function validateDestinationValue(value) {
    if (value === null || value === undefined) {
        return 'destination is required';
    }
    if (typeof value !== 'object' || Array.isArray(value)) {
        return 'destination must be an object';
    }
    const dest = value;
    const { kind, connectorInstanceId } = dest;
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
    // Structural invariants per kind.
    if (kind === DestinationKindENUM.LOCAL_FS) {
        // LOCAL_FS: connectorInstanceId must be absent (no credentials object needed).
        if (connectorInstanceId !== undefined) {
            return 'destination.connectorInstanceId must not be present for LOCAL_FS destinations';
        }
        if (!dest['path'] || typeof dest['path'] !== 'string') {
            return 'destination.path is required and must be a string for LOCAL_FS destinations';
        }
    }
    else {
        // S3 | SFTP: connectorInstanceId must be a valid UUID.
        if (!connectorInstanceId || typeof connectorInstanceId !== 'string') {
            return `destination.connectorInstanceId is required for ${kind} destinations`;
        }
        const uuidRe = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
        if (!uuidRe.test(connectorInstanceId)) {
            return 'destination.connectorInstanceId must be a valid UUID';
        }
    }
    return true;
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
            validator: {
                validate(value) {
                    return validateDestinationValue(value) === true;
                },
                defaultMessage() {
                    return 'destination is invalid';
                },
            },
        });
    };
}
