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
import { IsDateString, IsEnum, IsInt, IsNotEmpty, IsObject, IsOptional, IsString, IsUUID, Max, MaxLength, Min, } from 'class-validator';
import { DestinationKindENUM } from '../../shared/enums/destination-kind.enum.js';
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
    flowRunId;
    vertexId;
    destinationKind;
    destinationRef;
    destination;
    filename;
    mimeType;
    sizeBytes;
    checksum;
    metadata;
    expiresAt;
}
__decorate([
    ApiProperty({
        description: 'FK to the FlowRun that produced this artifact.',
        example: '6f2c7e1a-7b1d-4e1d-9f2e-2a8b1c4d6e10',
        type: String,
        format: 'uuid',
    }),
    IsUUID(),
    __metadata("design:type", String)
], CreateRunArtifactDTO.prototype, "flowRunId", void 0);
__decorate([
    ApiProperty({
        description: 'The graph vertex id that produced this artifact. ' +
            'Author-assigned string from the flow DAG; NOT a UUID.',
        example: 'vertex-record-artifact-1',
        type: String,
    }),
    IsString(),
    IsNotEmpty(),
    MaxLength(64),
    __metadata("design:type", String)
], CreateRunArtifactDTO.prototype, "vertexId", void 0);
__decorate([
    ApiProperty({
        description: 'Kind of destination where bytes were written.',
        enum: DestinationKindENUM,
        enumName: 'DestinationKindENUM',
        example: DestinationKindENUM.S3,
    }),
    IsEnum(DestinationKindENUM),
    __metadata("design:type", String)
], CreateRunArtifactDTO.prototype, "destinationKind", void 0);
__decorate([
    ApiProperty({
        description: 'Denormalized destination reference captured at write time so the row survives connector deletion. ' +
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
    ,
    IsDestinationRef(),
    __metadata("design:type", Object)
], CreateRunArtifactDTO.prototype, "destinationRef", void 0);
__decorate([
    ApiProperty({
        description: 'Destination union value that the component used. ' +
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
    ,
    IsDestination(),
    __metadata("design:type", Object)
], CreateRunArtifactDTO.prototype, "destination", void 0);
__decorate([
    ApiProperty({
        description: 'User-facing display name for the UI (not necessarily the S3 key leaf).',
        example: 'orders-2026-05-08.csv',
        type: String,
    }),
    IsString(),
    IsNotEmpty(),
    MaxLength(255),
    __metadata("design:type", String)
], CreateRunArtifactDTO.prototype, "filename", void 0);
__decorate([
    ApiProperty({
        description: 'MIME type of the artifact.',
        example: 'text/csv',
        type: String,
    }),
    IsString(),
    IsNotEmpty(),
    MaxLength(127),
    __metadata("design:type", String)
], CreateRunArtifactDTO.prototype, "mimeType", void 0);
__decorate([
    ApiProperty({
        description: 'Total bytes written to the destination. Computed by the worker during streaming. ' +
            'Must be a safe integer (0 ≤ sizeBytes ≤ Number.MAX_SAFE_INTEGER = 2^53-1). ' +
            'Values larger than this cannot be represented exactly as a JS number; the runner ' +
            'must chunk or reject artifacts exceeding ~9 PB.',
        example: 204800,
        type: Number,
        minimum: 0,
        maximum: Number.MAX_SAFE_INTEGER,
    }),
    IsInt(),
    Min(0),
    Max(Number.MAX_SAFE_INTEGER),
    __metadata("design:type", Number)
], CreateRunArtifactDTO.prototype, "sizeBytes", void 0);
__decorate([
    ApiProperty({
        description: 'SHA-256 hex checksum of the artifact bytes, computed during streaming. Lowercase, 64 hex chars.',
        example: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
        type: String,
    }),
    IsString(),
    IsNotEmpty(),
    MaxLength(64),
    __metadata("design:type", String)
], CreateRunArtifactDTO.prototype, "checksum", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Component-supplied extra metadata (row count, page count, sourceFlowId, etc.). Capped at 8 KB at the application layer.',
        type: 'object',
        additionalProperties: true,
        example: { rowCount: 1024 },
        nullable: true,
    }),
    IsOptional(),
    IsObject(),
    __metadata("design:type", Object)
], CreateRunArtifactDTO.prototype, "metadata", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'When this artifact row should be considered expired. ' +
            'Populated from Destination.expirySeconds at create time. S3 only; null for SFTP / LOCAL_FS.',
        example: '2026-05-09T13:00:00.000Z',
        type: String,
        format: 'date-time',
        nullable: true,
    }),
    IsOptional(),
    IsDateString(),
    __metadata("design:type", String)
], CreateRunArtifactDTO.prototype, "expiresAt", void 0);
