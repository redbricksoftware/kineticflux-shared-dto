import {
  IsBoolean, IsOptional, IsString, Length, Matches,
  registerDecorator, ValidatorConstraint, ValidatorConstraintInterface,
  type ValidationArguments, type ValidationOptions,
} from 'class-validator';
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
@ValidatorConstraint({ name: 'isS3AccessKeyId', async: false })
class IsS3AccessKeyIdConstraint implements ValidatorConstraintInterface {
  private minLength(args: ValidationArguments): number {
    const endpoint = (args.object as { endpoint?: unknown }).endpoint;
    return typeof endpoint === 'string' && endpoint.length > 0 ? 3 : 16;
  }

  validate(value: unknown, args: ValidationArguments): boolean {
    if (typeof value !== 'string') return false;
    return new RegExp(`^[A-Za-z0-9]{${this.minLength(args)},128}$`).test(value);
  }

  defaultMessage(args: ValidationArguments): string {
    return `accessKeyId must be alphanumeric, ${this.minLength(args)}-128 chars`;
  }
}

function IsS3AccessKeyId(validationOptions?: ValidationOptions) {
  return (object: object, propertyName: string) =>
    registerDecorator({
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
  @ApiProperty({
    description: 'Access key ID. Alphanumeric, 16-128 chars for AWS; 3-128 chars when a custom `endpoint` is set (MinIO/R2-style providers).',
    example: 'AKIAIOSFODNN7EXAMPLE',
  })
  @IsString()
  @IsS3AccessKeyId()
  accessKeyId!: string;

  @ApiProperty({ description: 'AWS secret access key.' })
  @IsString()
  @Length(16, 256)
  secretAccessKey!: string;

  @ApiProperty({ description: 'AWS region. Required even for custom endpoints.', example: 'us-east-1' })
  @IsString()
  @Length(1, 64)
  @Matches(/^[a-z0-9-]{1,64}$/, { message: 'region must be lowercase letters, numbers, and hyphens (1-64 chars)' })
  region!: string;

  @ApiProperty({ description: 'Default S3 bucket. May be overridden per-component.', example: 'my-data' })
  @IsString()
  @Matches(/^[a-z0-9][a-z0-9.-]{2,62}$/, { message: 'bucket must match S3 naming rules' })
  bucket!: string;

  @ApiPropertyOptional({
    description: 'Custom endpoint URL for Minio / Cloudflare R2 / MinIO-compatible storage. SSRF-checked at use.',
    example: 'https://minio.example.com',
  })
  @IsOptional()
  @IsPublicUrl({ protocols: ['https'] })
  endpoint?: string;

  @ApiPropertyOptional({
    description: 'Force path-style addressing. Required for Minio; defaults true when endpoint is set.',
    example: true,
  })
  @IsOptional()
  @IsBoolean()
  forcePathStyle?: boolean;
}
