import { IsOptional, IsString, Length, Matches } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsPublicUrl } from '../../validators/isPublicUrl.validator.js';

/**
 * Credentials supplied by the user in the SugarCRM connector modal.
 *
 * SugarCRM uses the OAuth2 password grant (server-to-server, no browser flow).
 * The user provides an instance URL plus their CRM username, password, and
 * optionally a client ID and client secret.
 *
 * Token endpoint (JSON POST body):
 *   `POST {instanceUrl}/rest/v11/oauth2/token`
 *   Body: `{ grant_type: 'password', client_id, client_secret, username, password, platform }`
 *   → `{ access_token, refresh_token, expires_in }`
 *
 * SSRF guard: `instanceUrl` is a user-supplied base URL (SugarCloud or
 * self-hosted). It is validated at BOTH the class-validator DTO layer (here)
 * AND inside the runner's `assertPublicUrl` call in `_shared.ts` (defense-in-depth).
 * The svc `enforceSchemaRegisteredUrlSsrfGuard` also applies a DNS-resolving guard
 * at connector-create time.
 *
 * Vault stores: `{ password, clientSecret? }` (password is always secret;
 * clientSecret is optional and secret when provided).
 * Instance metadata stores: `{ instanceUrl, username, clientId, platform? }`.
 *
 * NOTE: `accessToken` is intentionally absent from this DTO. Tokens are minted JIT
 * on every flow run — they are never persisted in Vault.
 *
 * Resolved envelope (runner-side):
 * `{ authType: 'SUGARCRM_OAUTH2', creds: { instanceUrl, username, clientId, accessToken } }`.
 *
 * Docs: https://support.sugarcrm.com/Documentation/Sugar_Developer/Sugar_Developer_Guide/Integration/Web_Services/REST_API/
 */
export class SugarcrmOAuth2CredentialsDTO {
  @ApiProperty({
    description:
      'Base URL of your SugarCRM instance (SugarCloud or self-hosted). ' +
      'Example: https://acme.sugarondemand.com or https://crm.example.com.',
    example: 'https://acme.sugarondemand.com',
  })
  @IsPublicUrl({ protocols: ['https', 'http'] })
  instanceUrl!: string;

  @ApiProperty({
    description: 'SugarCRM username used for the OAuth2 password grant.',
    example: 'admin',
  })
  @IsString()
  @Length(1, 256)
  username!: string;

  @ApiProperty({
    description: 'SugarCRM password for the specified username (sensitive — stored in Vault).',
    example: 'super-secret-password',
  })
  @IsString()
  @Length(1, 512)
  password!: string;

  @ApiPropertyOptional({
    description:
      'OAuth2 client ID. Defaults to the built-in "sugar" client when omitted. ' +
      'Custom OAuth2 apps created in Sugar Admin → OAuth Keys will have their own client ID.',
    example: 'sugar',
    default: 'sugar',
  })
  @IsOptional()
  @IsString()
  @Length(1, 256)
  clientId?: string;

  @ApiPropertyOptional({
    description:
      'OAuth2 client secret (sensitive — stored in Vault when provided). ' +
      'Leave blank when using the built-in "sugar" client, which has no secret.',
    example: '',
    default: '',
  })
  @IsOptional()
  @IsString()
  @Length(0, 512) // min 0 is intentional: the built-in "sugar" public OAuth client has no secret
  clientSecret?: string;

  @ApiPropertyOptional({
    description:
      'Platform name that the logins of KineticFlux have in Sugar. A login with the default "base" ends the ' +
      'session of the same user in the web page of Sugar. Sugar refuses a name that is not registered under ' +
      'Administration > Configure API Platforms.',
    example: 'kineticflux',
    default: 'base',
  })
  @IsOptional()
  @IsString()
  @Matches(/^[A-Za-z0-9_-]{0,127}$/, { message: 'platform may hold letters, digits, hyphens and underscores, 127 at most' })
  platform?: string;
}
