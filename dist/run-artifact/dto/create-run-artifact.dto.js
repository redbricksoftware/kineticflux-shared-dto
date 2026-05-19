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
exports.CreateRunArtifactDTO = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const destination_kind_enum_1 = require("../../shared/enums/destination-kind.enum");
const destination_dto_1 = require("./destination.dto");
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
class CreateRunArtifactDTO {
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
exports.CreateRunArtifactDTO = CreateRunArtifactDTO;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'FK to the FlowRun that produced this artifact.',
        example: '6f2c7e1a-7b1d-4e1d-9f2e-2a8b1c4d6e10',
        type: String,
        format: 'uuid',
    }),
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], CreateRunArtifactDTO.prototype, "flowRunId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'The graph vertex id that produced this artifact. ' +
            'Author-assigned string from the flow DAG; NOT a UUID.',
        example: 'vertex-record-artifact-1',
        type: String,
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(64),
    __metadata("design:type", String)
], CreateRunArtifactDTO.prototype, "vertexId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Kind of destination where bytes were written.',
        enum: destination_kind_enum_1.DestinationKindENUM,
        enumName: 'DestinationKindENUM',
        example: destination_kind_enum_1.DestinationKindENUM.S3,
    }),
    (0, class_validator_1.IsEnum)(destination_kind_enum_1.DestinationKindENUM),
    __metadata("design:type", String)
], CreateRunArtifactDTO.prototype, "destinationKind", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Denormalized destination reference captured at write time so the row survives connector deletion. ' +
            'Shape varies by destinationKind: ' +
            'S3 → { bucketKey, bucket, region, endpoint?, expirySeconds? }; ' +
            'SFTP → { remotePath, host, port }; ' +
            'LOCAL_FS → { localPath, runnerId, hostname }.',
        type: 'object',
        additionalProperties: true,
        example: { bucketKey: 'exports/run-1/output.csv', bucket: 'acme-kf', region: 'us-east-1' },
    }),
    (0, class_validator_1.IsObject)(),
    __metadata("design:type", Object)
], CreateRunArtifactDTO.prototype, "destinationRef", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Destination union value that the component used. ' +
            'Phase 1: only S3 destinations are accepted by the IsDestination validator.',
        type: 'object',
        additionalProperties: true,
        example: {
            kind: 'S3',
            connectorInstanceId: '6f1e2d3c-4b5a-4c6d-8e7f-0a1b2c3d4e5f',
            bucketKey: 'exports/${flowRunId}/output.csv',
        },
    }),
    (0, destination_dto_1.IsDestination)(),
    __metadata("design:type", Object)
], CreateRunArtifactDTO.prototype, "destination", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'User-facing display name for the UI (not necessarily the S3 key leaf).',
        example: 'orders-2026-05-08.csv',
        type: String,
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", String)
], CreateRunArtifactDTO.prototype, "filename", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'MIME type of the artifact.',
        example: 'text/csv',
        type: String,
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(127),
    __metadata("design:type", String)
], CreateRunArtifactDTO.prototype, "mimeType", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Total bytes written to the destination. Computed by the worker during streaming.',
        example: 204800,
        type: Number,
        minimum: 0,
    }),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], CreateRunArtifactDTO.prototype, "sizeBytes", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'SHA-256 hex checksum of the artifact bytes, computed during streaming. Lowercase, 64 hex chars.',
        example: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
        type: String,
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(64),
    __metadata("design:type", String)
], CreateRunArtifactDTO.prototype, "checksum", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Component-supplied extra metadata (row count, page count, sourceFlowId, etc.). Capped at 8 KB at the application layer.',
        type: 'object',
        additionalProperties: true,
        example: { rowCount: 1024 },
        nullable: true,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsObject)(),
    __metadata("design:type", Object)
], CreateRunArtifactDTO.prototype, "metadata", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'When this artifact row should be considered expired. ' +
            'Populated from Destination.expirySeconds at create time. S3 only; null for SFTP / LOCAL_FS.',
        example: '2026-05-09T13:00:00.000Z',
        type: String,
        format: 'date-time',
        nullable: true,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], CreateRunArtifactDTO.prototype, "expiresAt", void 0);
