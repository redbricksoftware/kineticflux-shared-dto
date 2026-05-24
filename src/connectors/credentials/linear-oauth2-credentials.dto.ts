import { IsString, Length } from 'class-validator';

/**
 * Credentials for a Linear ConnectorInstance (authType=LINEAR_OAUTH2).
 *
 * Produced by the OAuth2 handshake in svc — never accepted directly from the
 * client. Access tokens expire (~10 min default); refresh tokens are long-lived.
 * Both are stored in Vault.
 */
export class LinearOAuth2CredentialsDTO {
  @IsString()
  @Length(10, 4096)
  accessToken: string;

  @IsString()
  @Length(10, 4096)
  refreshToken: string;
}
