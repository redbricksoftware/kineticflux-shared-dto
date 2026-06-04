import { IsString, Length, Matches } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

/**
 * Credentials for a Slack ConnectorInstance (authType=BOT_TOKEN).
 * Stored encrypted in ConnectorInstance.credsJson by the existing svc
 * machinery; resolved at runtime by ctx.connectorInstanceResolver into
 * { authType: 'BOT_TOKEN', creds: { botToken } }.
 *
 * Spec: docs/superpowers/specs/2026-05-16-connectors-settings-redesign.md §5 Phase 2
 */
export class SlackBotTokenCredentialsDTO {
  @ApiProperty({
    description: 'Slack bot token (xoxb-…). Find at https://api.slack.com/apps under OAuth & Permissions.',
    example: 'xoxb-1234567890-1234567890-AbCdEfGhIjKlMnOpQrStUvWx',
  })
  @IsString()
  @Matches(/^xoxb-[A-Za-z0-9-]+$/, { message: 'botToken must look like "xoxb-…"' })
  @Length(20, 2048)
  botToken!: string;
}
