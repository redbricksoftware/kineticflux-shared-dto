import { IsString, Length } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

/**
 * Credentials for an Airtable ConnectorInstance (authType=AIRTABLE_OAUTH2).
 *
 * Produced by the OAuth2 + PKCE handshake in svc — never accepted directly
 * from the client. The DTO exists so the persistence + resolve paths can
 * validate the bytes the handshake stored.
 *
 * Both accessToken and refreshToken are stored encrypted via SecretRef.
 * Airtable rotates the refresh token on each use; the svc callback must store
 * the fresh pair after every refresh.
 */
export class AirtableOAuth2CredentialsDTO {
  @ApiProperty({
    description: 'OAuth2 access token from Airtable. Short-lived; refreshed via refreshToken.',
    example: 'a1b2c3d4e5f6...',
  })
  @IsString()
  @Length(20, 4096)
  accessToken!: string;

  @ApiProperty({
    description: 'OAuth2 refresh token from Airtable. Rotated on each use — store the fresh value immediately after every token refresh.',
    example: 'r1s2t3u4v5w6...',
  })
  @IsString()
  @Length(20, 4096)
  refreshToken!: string;
}
