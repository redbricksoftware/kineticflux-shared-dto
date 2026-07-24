var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { IsBoolean, IsOptional, IsString, Length, Matches, registerDecorator, ValidatorConstraint, } from 'class-validator';
import { IsPublicUrl } from '../../validators/isPublicUrl.validator.js';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
/**
 * DTO-BUG-013: real AWS access keys are always uppercase, but this DTO's own
 * `endpoint` field advertises support for S3-COMPATIBLE providers (MinIO,
 * Cloudflare R2), whose keys are lowercase and shorter than AWS's 16-char
 * floor (MinIO's default root user "minioadmin" is 10 chars). Charset is
 * relaxed to alphanumeric (both cases) unconditionally; the length floor
 * drops to 3 chars ONLY when a custom `endpoint` is present — the AWS-shape
 * 16-char floor still applies for the no-endpoint (real AWS) case.
 */
let IsS3AccessKeyIdConstraint = class IsS3AccessKeyIdConstraint {
    minLength(args) {
        const endpoint = args.object.endpoint;
        return typeof endpoint === 'string' && endpoint.length > 0 ? 3 : 16;
    }
    validate(value, args) {
        if (typeof value !== 'string')
            return false;
        return new RegExp(`^[A-Za-z0-9]{${this.minLength(args)},128}$`).test(value);
    }
    defaultMessage(args) {
        return `accessKeyId must be alphanumeric, ${this.minLength(args)}-128 chars`;
    }
};
IsS3AccessKeyIdConstraint = __decorate([
    ValidatorConstraint({ name: 'isS3AccessKeyId', async: false })
], IsS3AccessKeyIdConstraint);
function IsS3AccessKeyId(validationOptions) {
    return (object, propertyName) => registerDecorator({
        target: object.constructor,
        propertyName,
        options: validationOptions,
        validator: IsS3AccessKeyIdConstraint,
    });
}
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
export class S3CredentialsDTO {
    accessKeyId;
    secretAccessKey;
    region;
    bucket;
    endpoint;
    forcePathStyle;
}
__decorate([
    ApiProperty({
        description: 'Access key ID. Alphanumeric, 16-128 chars for AWS; 3-128 chars when a custom `endpoint` is set (MinIO/R2-style providers).',
        example: 'AKIAIOSFODNN7EXAMPLE',
    }),
    IsString(),
    IsS3AccessKeyId(),
    __metadata("design:type", String)
], S3CredentialsDTO.prototype, "accessKeyId", void 0);
__decorate([
    ApiProperty({ description: 'AWS secret access key.' }),
    IsString(),
    Length(16, 256),
    __metadata("design:type", String)
], S3CredentialsDTO.prototype, "secretAccessKey", void 0);
__decorate([
    ApiProperty({ description: 'AWS region. Required even for custom endpoints.', example: 'us-east-1' }),
    IsString(),
    Length(1, 64),
    Matches(/^[a-z0-9-]{1,64}$/, { message: 'region must be lowercase letters, numbers, and hyphens (1-64 chars)' }),
    __metadata("design:type", String)
], S3CredentialsDTO.prototype, "region", void 0);
__decorate([
    ApiProperty({ description: 'Default S3 bucket. May be overridden per-component.', example: 'my-data' }),
    IsString(),
    Matches(/^[a-z0-9][a-z0-9.-]{2,62}$/, { message: 'bucket must match S3 naming rules' }),
    __metadata("design:type", String)
], S3CredentialsDTO.prototype, "bucket", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Custom endpoint URL for Minio / Cloudflare R2 / MinIO-compatible storage. SSRF-checked at use.',
        example: 'https://minio.example.com',
    }),
    IsOptional(),
    IsPublicUrl({ protocols: ['https'] }),
    __metadata("design:type", String)
], S3CredentialsDTO.prototype, "endpoint", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Force path-style addressing. Required for Minio; defaults true when endpoint is set.',
        example: true,
    }),
    IsOptional(),
    IsBoolean(),
    __metadata("design:type", Boolean)
], S3CredentialsDTO.prototype, "forcePathStyle", void 0);
