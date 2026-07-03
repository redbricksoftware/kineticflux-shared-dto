import { IsOptional, IsString, IsUUID, Length } from 'class-validator';
import { IsPublicUrl } from '../../validators/isPublicUrl.validator.js';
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
    example: 'aaaabbbb-cccc-4ddd-8eee-ffff11112222',
  })
  @IsUUID()
  tenantId!: string;

  @ApiProperty({
    description: 'Azure AD application (client) ID (UUID).',
    example: '11112222-3333-4444-5555-666677778888',
  })
  @IsUUID()
  clientId!: string;

  @ApiProperty({
    description: 'Azure AD application client secret.',
  })
  @IsString()
  @Length(1, 1024)
  clientSecret!: string;

  @ApiProperty({
    description: 'Current OAuth2 access token.',
  })
  @IsString()
  @Length(1, 8192)
  accessToken!: string;

  @ApiProperty({
    description: 'OAuth2 refresh token used to obtain a new access token when expired.',
  })
  @IsString()
  @Length(1, 8192)
  refreshToken!: string;

  @ApiPropertyOptional({
    description: 'Space-separated list of OAuth2 scopes that were granted (as returned by Microsoft token endpoint).',
    example: 'Mail.Read Calendars.Read offline_access',
  })
  @IsOptional()
  @IsString()
  grantedScopes?: string;

  /**
   * Per-org Dataverse environment URL for Dynamics 365 (vendor='dynamics365').
   * Not used by m365 or power-bi — those resolve against fixed audiences
   * (graph.microsoft.com and analysis.windows.net/powerbi/api respectively).
   * Dynamics tokens are per-environment so the URL controls both the OAuth
   * scope at refresh time and the Web API base URL at request time.
   */
  @ApiPropertyOptional({
    description: 'Per-org Dataverse environment URL for Dynamics 365 (https://yourorg.crm.dynamics.com).',
    example: 'https://yourorg.crm.dynamics.com',
  })
  @IsOptional()
  @IsPublicUrl({ protocols: ['https'] })
  dataverseUrl?: string;
}
