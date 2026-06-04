import { IsOptional, IsString, Length } from 'class-validator';
import { IsPublicUrl } from '../../validators/isPublicUrl.validator.js';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

/**
 * Credentials for a generic_http ConnectorInstance with authType=OAUTH2_CLIENT_CREDENTIALS.
 * Two-legged machine-to-machine OAuth2 client_credentials grant.
 *
 * svc persists clientId + clientSecret to Vault; tokenUrl + scopes go to
 * ConnectorInstance.metadata for display (tokenUrl is not sensitive but the
 * shape mirrors ADP's metadata placement for tokenUrl).
 *
 * Resolved at runtime into { vendor: 'generic_http', authType: 'OAUTH2_CLIENT_CREDENTIALS',
 * creds: { clientId, clientSecret, tokenUrl, scopes? } }.
 *
 * Spec: docs/superpowers/specs/2026-05-17-connectors-phase-4-http-request-design.md §2.4
 */
export class GenericHttpOAuth2ClientCredentialsCredentialsDTO {
  @ApiProperty({
    description: 'OAuth2 client ID.',
    example: 'my-app-client-id',
  })
  @IsString()
  @Length(1, 512)
  clientId!: string;

  @ApiProperty({
    description: 'OAuth2 client secret.',
    example: 'my-app-client-secret',
  })
  @IsString()
  @Length(1, 1024)
  clientSecret!: string;

  @ApiProperty({
    description: 'OAuth2 token endpoint URL. https-only.',
    example: 'https://auth.example.com/oauth/token',
  })
  @IsString()
  @IsPublicUrl({ protocols: ['https'] })
  tokenUrl!: string;

  @ApiPropertyOptional({
    description: 'Optional space-separated OAuth2 scopes.',
    example: 'read:users write:posts',
  })
  @IsOptional()
  @IsString()
  @Length(1, 4096)
  scopes?: string;
}
