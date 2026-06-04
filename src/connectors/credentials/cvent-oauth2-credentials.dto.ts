import { IsString, Length } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

/**
 * Credentials supplied by the user in the Cvent connector modal.
 *
 * Cvent uses server-to-server OAuth2 (client_credentials grant) with a
 * FIXED token endpoint — there is NO browser-based authorization-code flow and NO
 * per-customer subdomain. The user pastes two values:
 *   - clientId     — OAuth2 client ID for the Cvent API application.
 *                    Non-secret, stored on instance.metadata.
 *   - clientSecret — OAuth2 client secret for the application (sensitive; stored in Vault).
 *
 * Token endpoint (HTTP Basic with clientId:clientSecret):
 *   `POST https://api-platform.cvent.com/ea/oauth2/token`
 *   Body: `grant_type=client_credentials&scope=read_event_basic read_attendee_basic`
 *
 * NOTE: `accessToken` is intentionally absent from this DTO. Tokens are minted JIT at
 * test time and at every flow run — they are never persisted in Vault.
 *
 * Vault stores only: `{ clientSecret }`.
 * Instance metadata stores: `{ clientId }`.
 *
 * Resolved envelope (runner-side):
 * `{ authType: 'CVENT_OAUTH2', creds: { clientId, clientSecret, accessToken } }`.
 *
 * API base: `https://api-platform.cvent.com/ea/`
 * Docs: https://developers.cvent.com/
 */
export class CventOAuth2CredentialsDTO {
  @ApiProperty({
    description:
      'OAuth2 client ID for the Cvent API application. Obtain from the Cvent Developer Console ' +
      'after registering your application.',
    example: 'abc123clientid',
  })
  @IsString()
  @Length(8, 128)
  clientId!: string;

  @ApiProperty({
    description:
      'OAuth2 client secret for the Cvent API application (sensitive — stored in Vault). ' +
      'Obtain from the Cvent Developer Console alongside the client ID.',
    example: 'super-secret-client-secret-value',
  })
  @IsString()
  @Length(8, 256)
  clientSecret!: string;
}
