import { IsString, Length, MaxLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { IsPublicUrl } from '../../validators/isPublicUrl.validator.js';

/**
 * Credentials for a Salesforce ConnectorInstance
 * (authType=SALESFORCE_CLIENT_CREDENTIALS). OAuth 2.0 Client Credentials
 * Flow against an External Client App with a "run-as" integration user.
 * myDomainUrl and consumerKey are non-sensitive (instance.metadata);
 * consumerSecret is sensitive and lives in Vault.
 *
 * The token endpoint is derived as `<myDomainUrl>/services/oauth2/token` —
 * the CC grant REQUIRES the org's My Domain host (login.salesforce.com is
 * rejected by Salesforce for this flow).
 *
 * Spec: docs/superpowers/specs/2026-07-11-salesforce-oauth-client-credentials-design.md
 */
export class SalesforceClientCredentialsDTO {
  @ApiProperty({
    description:
      'My Domain URL — https://<mydomain>.my.salesforce.com (production) or https://<mydomain>--<sandbox>.sandbox.my.salesforce.com (sandbox).',
    example: 'https://acme.my.salesforce.com',
  })
  @IsPublicUrl({ protocols: ['https'] })
  @MaxLength(2048)
  myDomainUrl!: string;

  @ApiProperty({
    description: 'External Client App Consumer Key (OAuth client_id — not a secret).',
    example: '3MVG9...KEY',
  })
  @IsString()
  @Length(1, 256)
  consumerKey!: string;

  @ApiProperty({
    description: 'External Client App Consumer Secret (sensitive).',
    example: 'ABCDEF0123456789',
  })
  @IsString()
  @Length(1, 1024)
  consumerSecret!: string;
}
