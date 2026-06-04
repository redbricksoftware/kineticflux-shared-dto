import { IsString, Length, Matches } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

/**
 * Xero OAuth2 credential — three-field Vault shape (tenantId + accessToken +
 * refreshToken). tenantId is the Xero organisation identifier discovered via
 * `GET https://api.xero.com/connections` immediately after the token exchange.
 * It must be sent on every API call as the `Xero-tenant-id` header (the API
 * base is `https://api.xero.com/api.xro/2.0/`). Access tokens are short-lived
 * (~30 min); refresh tokens are long-lived (~60d) and rotate on each refresh.
 *
 * Resolved envelope:
 * `{ authType: 'XERO_OAUTH2', creds: { tenantId, accessToken, refreshToken } }`.
 */
export class XeroOAuth2CredentialsDTO {
  @ApiProperty({
    description: 'Xero organisation tenant ID (UUID). Discovered via GET https://api.xero.com/connections after token exchange. Sent as the Xero-tenant-id header on every API call.',
    example: 'b1234567-89ab-cdef-0123-456789abcdef',
  })
  @IsString()
  @Matches(/^[0-9a-f-]{36}$/i, { message: 'tenantId must be a Xero organisation UUID' })
  tenantId!: string;

  @ApiProperty({
    description: 'Xero OAuth2 access token. Short-lived (~30 minutes).',
    example: '••••',
  })
  @IsString()
  @Length(20, 4096)
  accessToken!: string;

  @ApiProperty({
    description: 'Xero OAuth2 refresh token. Long-lived (~60 days); rotates on each refresh.',
    example: '••••',
  })
  @IsString()
  @Length(20, 4096)
  refreshToken!: string;
}
