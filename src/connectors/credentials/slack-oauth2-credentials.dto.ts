import { IsOptional, IsString, Length, Matches, MinLength } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

/**
 * Credentials for a Slack ConnectorInstance (authType=OAUTH2).
 *
 * Produced by the OAuth handshake in svc — never accepted directly from the
 * client. The DTO exists so the persistence + reveal paths (which mirror the
 * BOT_TOKEN shape) can validate the bytes the handshake stored.
 *
 * Spec: docs/superpowers/specs/2026-05-17-slack-oauth-design.md §3 (shared-dto)
 */
export class SlackOAuth2CredentialsDTO {
  @ApiProperty({
    description: 'Bot access token returned by oauth.v2.access (xoxb-...). Stored encrypted via SecretRef.',
    example: 'xoxb-1234567890-1234567890-AbCdEfGhIjKlMnOpQrStUvWx',
  })
  @IsString()
  @Matches(/^xoxb-[A-Za-z0-9-]+$/, { message: 'accessToken must look like "xoxb-…"' })
  @Length(20, 2048)
  accessToken!: string;

  @ApiProperty({
    description: 'Slack workspace (team) id the access token authorizes.',
    example: 'T12345ABCDE',
  })
  @IsString()
  @MinLength(3)
  workspaceId!: string;

  @ApiProperty({
    description: 'Workspace display name captured at OAuth time. Surfaced as the instance label.',
    example: 'Acme Inc',
  })
  @IsString()
  @MinLength(1)
  workspaceName!: string;

  @ApiPropertyOptional({
    description: 'Bot user id within the workspace, as returned by oauth.v2.access. Used to scope future bot-message lookups.',
    example: 'U12345BOT',
    nullable: true,
  })
  @IsOptional()
  @IsString()
  botUserId?: string;

  @ApiPropertyOptional({
    description: 'Granted bot scopes (comma-separated, exactly as Slack returned).',
    example: 'chat:write,channels:read',
    nullable: true,
  })
  @IsOptional()
  @IsString()
  scopes?: string;
}
