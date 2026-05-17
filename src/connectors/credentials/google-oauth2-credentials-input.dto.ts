import { IsString, Length, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

/**
 * Input shape for the JSON-paste fallback when a deployment has not configured
 * the platform Google OAuth app (no GOOGLE_CLIENT_ID env). The user pastes
 * their own Google Cloud project's `client_id` + `client_secret` + a
 * pre-minted `refresh_token`; svc performs a one-shot refresh→access exchange
 * against Google's token endpoint, captures `grantedScopes` from the response,
 * and persists a full {@link GoogleOAuth2CredentialsDTO} to Vault.
 *
 * The platform OAuth-popup path does NOT use this DTO — it produces
 * {@link GoogleOAuth2CredentialsDTO} directly from the consent callback.
 *
 * Spec: docs/superpowers/specs/2026-05-16-connectors-settings-redesign.md §5 Phase 7
 */
export class GoogleOAuth2CredentialsInputDTO {
  @ApiProperty({
    description: 'Google Cloud OAuth client ID (ends with .apps.googleusercontent.com).',
    example: '123456789012-abc...xyz.apps.googleusercontent.com',
  })
  @IsString()
  @MinLength(10)
  @Length(10, 256)
  clientId: string;

  @ApiProperty({
    description: 'Google Cloud OAuth client secret.',
    example: 'GOCSPX-abc...xyz',
  })
  @IsString()
  @MinLength(10)
  @Length(10, 256)
  clientSecret: string;

  @ApiProperty({
    description: 'Refresh token minted via an external OAuth handshake (e.g. oauth2-playground or a one-off script).',
    example: '1//04abcdEFGHijklMNOPqrstuvWXyz_-1234567890',
  })
  @IsString()
  @MinLength(10)
  @Length(10, 4096)
  refreshToken: string;
}
