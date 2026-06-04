import { IsString, Length } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

/**
 * Credentials for a Notion ConnectorInstance (authType=NOTION_OAUTH2).
 *
 * Produced by the OAuth handshake in svc — never accepted directly from the
 * client. The DTO exists so the persistence + resolve paths can validate the
 * bytes the handshake stored.
 *
 * NOTE: Notion OAuth2 access tokens are PERMANENT until revoked — there is
 * NO refresh token. The envelope therefore carries only `accessToken`.
 */
export class NotionOAuth2CredentialsDTO {
  @ApiProperty({
    description: 'OAuth2 access token from Notion. Permanent until revoked by the user or integration.',
    example: 'ntn_abc123...',
  })
  @IsString()
  @Length(20, 4096)
  accessToken!: string;
}
