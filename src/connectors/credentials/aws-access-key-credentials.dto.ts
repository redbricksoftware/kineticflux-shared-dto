import { IsString, Length, Matches, MaxLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { IsPublicUrl } from '../../validators/isPublicUrl.validator.js';

/**
 * Credentials for an AWS access-key ConnectorInstance (authType=AWS_ACCESS_KEY).
 *
 * Distinct from S3_ACCESS_KEY (which carries a `bucket` field) and AWS_SNS
 * (which has no `queueUrl`). This arm is used by SQS-based polling triggers
 * and other general AWS SDK consumers. The queueUrl field is the full SQS
 * queue URL as returned by the AWS Console or CreateQueue API.
 *
 * Resolved envelope:
 * `{ authType: 'AWS_ACCESS_KEY', creds: { accessKeyId, secretAccessKey, region, queueUrl } }`.
 */
export class AwsAccessKeyCredentialsDTO {
  @ApiProperty({
    description: 'AWS access key ID (uppercase alphanumeric, 16-128 chars).',
    example: 'AKIAIOSFODNN7EXAMPLE',
  })
  @IsString()
  @Matches(/^[A-Z0-9]{16,128}$/, { message: 'accessKeyId must be uppercase alphanumeric, 16-128 chars' })
  accessKeyId!: string;

  @ApiProperty({
    description: 'AWS secret access key.',
  })
  @IsString()
  @Length(16, 256)
  secretAccessKey!: string;

  @ApiProperty({
    description: 'AWS region (lowercase letters, numbers, hyphens; 1-64 chars).',
    example: 'us-east-1',
  })
  @IsString()
  @Matches(/^[a-z0-9-]{1,64}$/, { message: 'region must be lowercase letters, numbers, and hyphens (1-64 chars)' })
  region!: string;

  @ApiProperty({
    description: 'Full SQS queue URL as returned by the AWS Console or CreateQueue API.',
    example: 'https://sqs.us-east-1.amazonaws.com/123456789012/my-queue',
  })
  @IsPublicUrl({ protocols: ['https'] })
  @MaxLength(1024)
  queueUrl!: string;
}
