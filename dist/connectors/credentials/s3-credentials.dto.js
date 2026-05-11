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
exports.S3CredentialsDTO = void 0;
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
/**
 * Credentials for an S3-style ConnectorInstance. Same shape used by the
 * existing artifact-store path (runner/src/worker/artifactStore/s3.ts);
 * promoted here so svc can validate at instance create/update time.
 *
 * Single ConnectorInstance row serves both internal artifact storage
 * (referenced by File Exporter's destination) AND user-facing S3
 * components (Spec C). The role is determined by which component
 * references the instance, not by the row itself.
 *
 * Spec: docs/superpowers/specs/2026-05-11-s3-connector-design.md §3.3
 */
class S3CredentialsDTO {
    accessKeyId;
    secretAccessKey;
    region;
    bucket;
    endpoint;
    forcePathStyle;
}
exports.S3CredentialsDTO = S3CredentialsDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'AWS access key ID.', example: 'AKIAIOSFODNN7EXAMPLE' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Matches)(/^[A-Z0-9]{16,128}$/, { message: 'accessKeyId must be uppercase alphanumeric, 16-128 chars' }),
    __metadata("design:type", String)
], S3CredentialsDTO.prototype, "accessKeyId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'AWS secret access key.' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(16, 256),
    __metadata("design:type", String)
], S3CredentialsDTO.prototype, "secretAccessKey", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'AWS region. Required even for custom endpoints.', example: 'us-east-1' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(1, 64),
    (0, class_validator_1.Matches)(/^[a-z0-9-]{1,64}$/, { message: 'region must be lowercase letters, numbers, and hyphens (1-64 chars)' }),
    __metadata("design:type", String)
], S3CredentialsDTO.prototype, "region", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Default S3 bucket. May be overridden per-component.', example: 'my-data' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Matches)(/^[a-z0-9][a-z0-9.-]{2,62}$/, { message: 'bucket must match S3 naming rules' }),
    __metadata("design:type", String)
], S3CredentialsDTO.prototype, "bucket", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Custom endpoint URL for Minio / Cloudflare R2 / MinIO-compatible storage. SSRF-checked at use.',
        example: 'https://minio.internal.example.com',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsUrl)({ require_protocol: true }),
    __metadata("design:type", String)
], S3CredentialsDTO.prototype, "endpoint", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Force path-style addressing. Required for Minio; defaults true when endpoint is set.',
        example: true,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], S3CredentialsDTO.prototype, "forcePathStyle", void 0);
