import { IsString, Length } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

/**
 * Zoom OAuth2 credential — four-field Vault shape (userId + accountId +
 * accessToken + refreshToken). userId is the Zoom user UUID (~22 chars,
 * base64-ish) and accountId are discovered via `GET https://api.zoom.us/v2/users/me`
 * immediately after the token exchange. Both non-secret identifiers live on
 * instance.metadata; accessToken and refreshToken are the OAuth2 handshake
 * tokens (live in Vault via SecretRef). Access tokens are short-lived (1 hour);
 * refresh tokens are 90-day rolling and rotate on each refresh.
 *
 * Authorization URL: https://zoom.us/oauth/authorize
 * Token URL: https://zoom.us/oauth/token (HTTP Basic client auth)
 * API base: https://api.zoom.us/v2/
 *
 * Resolved envelope:
 * `{ authType: 'ZOOM_OAUTH2', creds: { userId, accountId, accessToken, refreshToken } }`.
 */
export class ZoomOAuth2CredentialsDTO {
  @ApiProperty({
    description: 'Zoom user UUID (~22 chars). Discovered via GET https://api.zoom.us/v2/users/me after the token exchange. Stored in instance.metadata (non-secret).',
    example: 'AbCdEfGh12IjKlMnOpQrSt',
  })
  @IsString()
  @Length(8, 64)
  userId!: string;

  @ApiProperty({
    description: 'Zoom account ID. Discovered via GET https://api.zoom.us/v2/users/me after the token exchange. Stored in instance.metadata (non-secret).',
    example: 'ABCDE12345',
  })
  @IsString()
  @Length(4, 64)
  accountId!: string;

  @ApiProperty({
    description: 'Zoom OAuth2 access token. Short-lived (1 hour). Sent as Bearer token on every API call.',
    example: '••••',
  })
  @IsString()
  @Length(20, 4096)
  accessToken!: string;

  @ApiProperty({
    description: 'Zoom OAuth2 refresh token. 90-day rolling; rotates on each refresh.',
    example: '••••',
  })
  @IsString()
  @Length(20, 4096)
  refreshToken!: string;
}
