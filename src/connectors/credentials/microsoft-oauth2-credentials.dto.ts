import { IsOptional, IsString, IsUUID, Length } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

/**
 * Credentials for a Microsoft OAuth2 ConnectorInstance
 * (authType=MICROSOFT_OAUTH2).
 *
 * Covers Microsoft 365, Azure AD, Teams, Outlook, SharePoint, and OneDrive
 * connectors. tenantId scopes the token endpoint; clientId + clientSecret
 * identify the registered Azure AD application; accessToken + refreshToken are
 * the user-delegated or app tokens. grantedScopes is stored as a
 * space-separated string (matching Microsoft's token response format) for
 * runtime scope-check decisions.
 *
 * Resolved envelope:
 * `{ authType: 'MICROSOFT_OAUTH2', creds: { tenantId, clientId, clientSecret,
 *   accessToken, refreshToken, grantedScopes? } }`.
 */
export class MicrosoftOAuth2CredentialsDTO {
  @ApiProperty({
    description: 'Azure Active Directory tenant ID (UUID).',
    example: 'aaaabbbb-cccc-dddd-eeee-ffffgggghhh',
  })
  @IsUUID()
  tenantId: string;

  @ApiProperty({
    description: 'Azure AD application (client) ID (UUID).',
    example: '11112222-3333-4444-5555-666677778888',
  })
  @IsUUID()
  clientId: string;

  @ApiProperty({
    description: 'Azure AD application client secret.',
  })
  @IsString()
  @Length(1, 1024)
  clientSecret: string;

  @ApiProperty({
    description: 'Current OAuth2 access token.',
  })
  @IsString()
  @Length(1, 8192)
  accessToken: string;

  @ApiProperty({
    description: 'OAuth2 refresh token used to obtain a new access token when expired.',
  })
  @IsString()
  @Length(1, 8192)
  refreshToken: string;

  @ApiPropertyOptional({
    description: 'Space-separated list of OAuth2 scopes that were granted (as returned by Microsoft token endpoint).',
    example: 'Mail.Read Calendars.Read offline_access',
  })
  @IsOptional()
  @IsString()
  grantedScopes?: string;
}
