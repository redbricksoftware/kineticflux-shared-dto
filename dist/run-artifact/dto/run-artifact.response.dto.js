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
exports.RunArtifactResponseDTO = void 0;
const swagger_1 = require("@nestjs/swagger");
const destination_kind_enum_1 = require("../../shared/enums/destination-kind.enum");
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
class RunArtifactResponseDTO {
    runArtifactId;
    organizationId;
    flowRunId;
    vertexId;
    destinationKind;
    destinationRef;
    filename;
    mimeType;
    sizeBytes;
    checksum;
    createdAt;
    expiresAt;
    metadataJson;
    signedUrl;
}
exports.RunArtifactResponseDTO = RunArtifactResponseDTO;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Artifact primary key (UUID v4).',
        example: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
        type: String,
        format: 'uuid',
    }),
    __metadata("design:type", String)
], RunArtifactResponseDTO.prototype, "runArtifactId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Owning organization id.',
        example: '11111111-2222-3333-4444-555555555555',
        type: String,
        format: 'uuid',
    }),
    __metadata("design:type", String)
], RunArtifactResponseDTO.prototype, "organizationId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'FK to the FlowRun that produced this artifact.',
        example: '6f2c7e1a-7b1d-4e1d-9f2e-2a8b1c4d6e10',
        type: String,
        format: 'uuid',
    }),
    __metadata("design:type", String)
], RunArtifactResponseDTO.prototype, "flowRunId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Graph vertex id of the producing component.',
        example: 'vertex-record-artifact-1',
        type: String,
    }),
    __metadata("design:type", String)
], RunArtifactResponseDTO.prototype, "vertexId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Storage backend kind.',
        enum: destination_kind_enum_1.DestinationKindENUM,
        enumName: 'DestinationKindENUM',
        example: destination_kind_enum_1.DestinationKindENUM.S3,
    }),
    __metadata("design:type", String)
], RunArtifactResponseDTO.prototype, "destinationKind", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Denormalized destination snapshot. Shape varies by destinationKind.',
        type: 'object',
        additionalProperties: true,
    }),
    __metadata("design:type", Object)
], RunArtifactResponseDTO.prototype, "destinationRef", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'User-facing display name.',
        example: 'orders-2026-05-08.csv',
        type: String,
    }),
    __metadata("design:type", String)
], RunArtifactResponseDTO.prototype, "filename", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'MIME type.',
        example: 'text/csv',
        type: String,
    }),
    __metadata("design:type", String)
], RunArtifactResponseDTO.prototype, "mimeType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Total bytes written.',
        example: 204800,
        type: Number,
    }),
    __metadata("design:type", Number)
], RunArtifactResponseDTO.prototype, "sizeBytes", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'SHA-256 hex checksum (lowercase, 64 chars).',
        example: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
        type: String,
    }),
    __metadata("design:type", String)
], RunArtifactResponseDTO.prototype, "checksum", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'When the artifact row was created.',
        example: '2026-05-08T13:24:00.000Z',
        type: String,
        format: 'date-time',
    }),
    __metadata("design:type", Date)
], RunArtifactResponseDTO.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'When the artifact expires. S3 only; null for SFTP and LOCAL_FS rows. ' +
            'The daily retention sweep deletes the S3 object and this row after this timestamp.',
        example: '2026-05-09T13:24:00.000Z',
        type: String,
        format: 'date-time',
        nullable: true,
    }),
    __metadata("design:type", Object)
], RunArtifactResponseDTO.prototype, "expiresAt", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Component-supplied metadata (row count, page count, etc.).',
        type: 'object',
        additionalProperties: true,
        nullable: true,
    }),
    __metadata("design:type", Object)
], RunArtifactResponseDTO.prototype, "metadataJson", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Pre-signed S3 download URL. Re-minted on every GET with a 15-minute TTL ' +
            '(or min(15 min, time-until-expiresAt) if the row is close to expiry). ' +
            'Null for SFTP and LOCAL_FS destinations — those backends do not support signed URLs.',
        example: 'https://bucket.s3.amazonaws.com/key?X-Amz-Signature=...',
        type: String,
        nullable: true,
    }),
    __metadata("design:type", Object)
], RunArtifactResponseDTO.prototype, "signedUrl", void 0);
