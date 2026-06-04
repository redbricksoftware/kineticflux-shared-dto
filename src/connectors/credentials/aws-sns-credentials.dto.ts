import { IsString, Length, Matches } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

/**
 * Credentials for an AWS SNS ConnectorInstance.
 *
 * Three fields: access key ID (public, starts with `AKIA`), secret access
 * key (Vault), and region (e.g. `us-east-1`). The runner's sms-send AWS SNS
 * client signs each Publish request with SigV4 using the resolved pair.
 *
 * Resolved at runtime by ctx.connectorInstanceResolver into
 * { authType: 'AWS_SNS', creds: { accessKeyId, secretAccessKey, region } }.
 *
 * Why a vendor-specific DTO instead of reusing S3CredentialsDTO: S3's
 * resolved shape requires `bucket`, which has no meaning for SNS. Treating
 * SNS as its own envelope keeps `bucket` non-optional everywhere it's
 * needed and avoids leaking S3 vocabulary into messaging code paths.
 *
 * Spec: meta/docs/superpowers/specs/2026-05-19-standalone-component-credential-ux-design.md
 */
export class AwsSnsCredentialsDTO {
  @ApiProperty({
    description: 'AWS access key ID (starts with AKIA, followed by 16 uppercase alphanumerics). Public identifier.',
    example: 'AKIAEXAMPLEEXAMPLE12',
  })
  @IsString()
  @Length(20, 20)
  @Matches(/^AKIA[0-9A-Z]{16}$/, { message: 'accessKeyId must be the literal "AKIA" prefix followed by 16 uppercase alphanumerics' })
  accessKeyId!: string;

  @ApiProperty({
    description: 'AWS secret access key (40 base64-ish chars). Stored as a secret.',
    example: 'wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY',
  })
  @IsString()
  @Length(40, 64)
  secretAccessKey!: string;

  @ApiProperty({
    description: 'AWS region for the SNS endpoint (e.g. us-east-1). SNS endpoints are region-scoped.',
    example: 'us-east-1',
  })
  @IsString()
  @Length(1, 64)
  region!: string;
}
