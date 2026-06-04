import { IsString, Length, MaxLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { IsPublicUrl } from '../../validators/isPublicUrl.validator.js';

/**
 * Credentials for a Salesforce ConnectorInstance (authType=SALESFORCE_USERPASS).
 * Classic SOAP login flow: loginUrl + username + password + securityToken.
 * loginUrl is non-sensitive (test/prod selector); the other 3 fields are
 * sensitive and live in Vault. Per-org migration to OAuth2 is future work.
 *
 * Spec: docs/superpowers/specs/2026-05-16-connectors-settings-redesign.md §5 Phase 6.
 */
export class SalesforceUserpassCredentialsDTO {
  @ApiProperty({
    description: 'Login URL — https://login.salesforce.com (prod) or https://test.salesforce.com (sandbox).',
    example: 'https://login.salesforce.com',
  })
  @IsPublicUrl({ protocols: ['https'] })
  @MaxLength(2048)
  loginUrl!: string;

  @ApiProperty({
    description: 'Salesforce username (typically an email).',
    example: 'integration@example.com',
  })
  @IsString()
  @Length(1, 320)
  username!: string;

  @ApiProperty({
    description: 'Salesforce password (sensitive).',
    example: 'hunter2',
  })
  @IsString()
  @Length(1, 1024)
  password!: string;

  @ApiProperty({
    description: 'Per-user security token (sensitive). Set up under Personal Settings → Reset My Security Token.',
    example: 'AbCdEfGhIjKlMnOp',
  })
  @IsString()
  @Length(1, 1024)
  securityToken!: string;
}
