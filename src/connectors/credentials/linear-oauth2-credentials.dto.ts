import { IsString, Length } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

/**
 * Credentials for a Linear ConnectorInstance (authType=LINEAR_OAUTH2).
 *
 * Produced by the OAuth2 handshake in svc — never accepted directly from the
 * client. Access tokens expire (~10 min default); refresh tokens are long-lived.
 * Both are stored in Vault.
 */
export class LinearOAuth2CredentialsDTO {
  @ApiProperty({
    description: 'Linear OAuth2 access token. Short-lived (~10 min default). Sent as Bearer token on every API call.',
    example: '••••',
  })
  @IsString()
  @Length(10, 4096)
  accessToken!: string;

  @ApiProperty({
    description: 'Linear OAuth2 refresh token. Long-lived; used to obtain a new access token when the current one expires.',
    example: '••••',
  })
  @IsString()
  @Length(10, 4096)
  refreshToken!: string;
}
