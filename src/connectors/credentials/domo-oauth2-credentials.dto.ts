import { IsString, Length } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

/**
 * Credentials supplied by the user in the Domo connector modal.
 *
 * Domo uses server-to-server OAuth2 (client_credentials grant) with a
 * FIXED token endpoint — there is NO browser-based authorization-code flow and NO
 * per-customer subdomain. The user pastes two values:
 *   - clientId     — OAuth2 client ID for the Domo API application.
 *                    Non-secret, stored on instance.metadata.
 *   - clientSecret — OAuth2 client secret for the application (sensitive; stored in Vault).
 *
 * Token endpoint (HTTP Basic with clientId:clientSecret):
 *   `POST https://api.domo.com/oauth/token?grant_type=client_credentials&scope=data%20user`
 *   Authorization: Basic base64(clientId:clientSecret)
 *
 * NOTE: `accessToken` is intentionally absent from this DTO. Tokens are minted JIT at
 * test time and at every flow run — they are never persisted in Vault.
 *
 * Vault stores only: `{ clientSecret }`.
 * Instance metadata stores: `{ clientId }`.
 *
 * Resolved envelope (runner-side):
 * `{ authType: 'DOMO_OAUTH2', creds: { clientId, clientSecret, accessToken } }`.
 *
 * API base: `https://api.domo.com/v1/`
 * Docs: https://developer.domo.com/portal/8ba8b31a75e44-domo-apis
 */
export class DomoOAuth2CredentialsDTO {
  @ApiProperty({
    description:
      'OAuth2 client ID for the Domo API application. Obtain from Domo Developer Portal ' +
      'after creating a Domo client.',
    example: 'abc123-client-id',
  })
  @IsString()
  @Length(8, 256)
  clientId!: string;

  @ApiProperty({
    description:
      'OAuth2 client secret for the Domo API application (sensitive — stored in Vault). ' +
      'Obtain from Domo Developer Portal alongside the client ID.',
    example: 'super-secret-client-secret-value',
  })
  @IsString()
  @Length(8, 512)
  clientSecret!: string;
}
