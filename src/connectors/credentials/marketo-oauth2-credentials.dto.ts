import { IsString, Length, Matches } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

/**
 * Credentials supplied by the user in the Marketo Engage connector modal.
 *
 * Marketo uses server-to-server OAuth2 (client_credentials grant) — there
 * is NO browser-based authorization-code flow. The user pastes three values:
 *   - munchkinId   — per-customer identifier that determines the API base URL
 *                    (`https://{munchkinId}.mktorest.com/`). Format: `123-ABC-456`.
 *   - clientId     — OAuth2 client ID from Marketo Admin → LaunchPoint service.
 *   - clientSecret — OAuth2 client secret (sensitive; stored in Vault only).
 *
 * NOTE: `accessToken` is intentionally absent from this DTO. It is minted JIT
 * by svc during `testCredentials` and by the runner during `resolveCredentials`
 * via `GET /identity/oauth/token?grant_type=client_credentials&...`. The token
 * is never persisted in Vault.
 *
 * Resolved envelope (runner-side):
 * `{ authType: 'MARKETO_OAUTH2', creds: { munchkinId, clientId, clientSecret, accessToken } }`.
 *
 * Spec: Marketo REST API Authentication
 * https://developers.marketo.com/rest-api/authentication/
 */
export class MarketoOAuth2CredentialsDTO {
  @ApiProperty({
    description:
      'Marketo Munchkin ID — the per-customer identifier that forms the API base URL. ' +
      'Format: 3 digits, dash, 3 uppercase letters, dash, 3 digits (e.g. 123-ABC-456). ' +
      'Found in Marketo Admin → Integration → Munchkin.',
    example: '123-ABC-456',
  })
  @IsString()
  @Matches(/^[0-9]{3}-[A-Z]{3}-[0-9]{3}$/, {
    message: 'munchkinId must be in 123-ABC-456 format (3 digits, dash, 3 uppercase letters, dash, 3 digits)',
  })
  munchkinId!: string;

  @ApiProperty({
    description:
      'OAuth2 client ID for the Marketo LaunchPoint service. ' +
      'Found in Marketo Admin → Integration → LaunchPoint → View Details.',
    example: 'a1b2c3d4-1234-5678-abcd-ef0123456789',
  })
  @IsString()
  @Length(20, 200)
  clientId!: string;

  @ApiProperty({
    description:
      'OAuth2 client secret for the Marketo LaunchPoint service (sensitive — stored in Vault). ' +
      'Found in Marketo Admin → Integration → LaunchPoint → View Details.',
    example: 'abcdef1234567890abcdef1234567890',
  })
  @IsString()
  @Length(20, 200)
  clientSecret!: string;
}
