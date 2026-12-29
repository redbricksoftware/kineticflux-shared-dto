import { IsIn, IsOptional, IsString, Length, Matches } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

/** Their hosts are in runner/src/connectors/adp/adp-regions.ts and svc/src/connectors/internal/adpRegions.ts. */
const ADP_REGIONS = ['na', 'eu'] as const;

const PEM_CERT_PATTERN =
  /^-----BEGIN CERTIFICATE-----[\s\S]+-----END CERTIFICATE-----\s*$/;
const PEM_KEY_PATTERN =
  /^-----BEGIN (?:RSA |EC |ENCRYPTED )?PRIVATE KEY-----[\s\S]+-----END (?:RSA |EC |ENCRYPTED )?PRIVATE KEY-----\s*$/;

/**
 * Credentials for an ADP ConnectorInstance (authType=MTLS_OAUTH2).
 * Only svc uses them (AdpProxyService); they never reach the runner.
 *
 * Spec: docs/superpowers/specs/2026-05-16-connectors-settings-redesign.md §5 Phase 3
 */
export class AdpMTLSOAuth2CredentialsDTO {
  @ApiProperty({ description: 'ADP OAuth2 client ID.' })
  @IsString()
  @Length(1, 256)
  clientId!: string;

  @ApiProperty({ description: 'ADP OAuth2 client secret.' })
  @IsString()
  @Length(1, 512)
  clientSecret!: string;

  @ApiProperty({
    description: 'PEM-encoded client certificate used for ADP mTLS.',
  })
  @IsString()
  @Length(50, 16384)
  @Matches(PEM_CERT_PATTERN, {
    message: 'certificatePem must be a PEM-encoded certificate',
  })
  certificatePem!: string;

  @ApiProperty({
    description: 'PEM-encoded private key for the client certificate.',
  })
  @IsString()
  @Length(50, 16384)
  @Matches(PEM_KEY_PATTERN, {
    message: 'privateKeyPem must be a PEM-encoded private key',
  })
  privateKeyPem!: string;

  @ApiPropertyOptional({
    description: 'Passphrase of the private key. Only for an encrypted key.',
  })
  @IsOptional()
  @IsString()
  @Length(0, 1024)
  privateKeyPassphrase?: string;

  @ApiPropertyOptional({
    description:
      'Where ADP hosts the organization: na (North America, the default) or eu (outside of it). It sets the hosts for both the token and the data.',
    enum: ADP_REGIONS,
  })
  @IsOptional()
  @IsIn(ADP_REGIONS)
  region?: (typeof ADP_REGIONS)[number];
}
