import { IsString, Length, Matches } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

/**
 * Credentials supplied by the user in the Paylocity connector modal.
 *
 * Paylocity Web Link API uses server-to-server OAuth2 (client_credentials grant) with a
 * FIXED token endpoint — there is NO browser-based authorization-code flow and NO
 * per-customer subdomain. The user pastes three values:
 *   - companyId    — Paylocity company identifier assigned at onboarding (e.g. "12345" or
 *                    an alphanumeric code). Determines the `{companyId}` path parameter on
 *                    every API call. Non-secret, stored on instance.metadata.
 *   - clientId     — OAuth2 client ID for the Paylocity Web Link API application.
 *                    Non-secret, stored on instance.metadata.
 *   - clientSecret — OAuth2 client secret for the application (sensitive; stored in Vault).
 *
 * Token endpoint (HTTP Basic with clientId:clientSecret):
 *   `POST https://api.paylocity.com/IdentityServer/connect/token`
 *   Body: `grant_type=client_credentials&scope=WebLinkAPI`
 *
 * NOTE: `accessToken` is intentionally absent from this DTO. Tokens are minted JIT at
 * test time and at every flow run — they are never persisted in Vault.
 *
 * Vault stores only: `{ clientSecret }`.
 * Instance metadata stores: `{ companyId, clientId }`.
 *
 * Resolved envelope (runner-side):
 * `{ authType: 'PAYLOCITY_OAUTH2', creds: { companyId, clientId, clientSecret, accessToken } }`.
 *
 * API base: `https://api.paylocity.com/api/v2/`
 * Docs: https://developer.paylocity.com/integrations/reference/
 */
export class PaylocityOAuth2CredentialsDTO {
  @ApiProperty({
    description:
      'Paylocity company identifier assigned at onboarding. Typically a numeric or alphanumeric ' +
      'code (e.g. "12345"). Used as the {companyId} path parameter on every API call. ' +
      'Find it in Paylocity under Company Setup or from your Paylocity implementation contact.',
    example: '123456',
  })
  @IsString()
  @Length(1, 50)
  @Matches(/^[A-Za-z0-9]+$/, {
    message: 'companyId must contain only alphanumeric characters (A–Z, a–z, 0–9)',
  })
  companyId!: string;

  @ApiProperty({
    description:
      'OAuth2 client ID for the Paylocity Web Link API application. ' +
      'Obtain from Paylocity Support after requesting API access.',
    example: 'abc123clientid',
  })
  @IsString()
  @Length(1, 200)
  clientId!: string;

  @ApiProperty({
    description:
      'OAuth2 client secret for the Paylocity Web Link API application (sensitive — stored in Vault). ' +
      'Obtain from Paylocity Support alongside the client ID.',
    example: 'super-secret-client-secret-value',
  })
  @IsString()
  @Length(1, 300)
  clientSecret!: string;
}
