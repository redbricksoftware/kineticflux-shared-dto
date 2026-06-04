import { IsEmail, IsString, Length, Matches } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

/**
 * Credentials for a Zendesk ConnectorInstance (authType=ZENDESK_API_TOKEN).
 * Stored encrypted in ConnectorInstance.credsJson by the existing svc
 * machinery; resolved at runtime by ctx.connectorInstanceResolver into
 * { authType: 'ZENDESK_API_TOKEN', creds: { subdomain, email, apiToken } }.
 *
 * subdomain + email are non-secret in principle but live in the Vault payload
 * alongside apiToken so the entire envelope rotates atomically when an admin
 * re-issues the token (which Zendesk does on a per-token basis — there is no
 * stable "credential id" to track separately).
 */
export class ZendeskApiTokenCredentialsDTO {
  @ApiProperty({
    description: 'Zendesk subdomain — the "acme" in acme.zendesk.com. Lowercase letters, digits, and hyphens; must start and end alphanumeric; max 63 chars.',
    example: 'acmedev',
  })
  @IsString()
  @Matches(/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/, {
    message: 'subdomain must match ^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$ — no dots, ASCII only',
  })
  @Length(1, 63)
  subdomain!: string;

  @ApiProperty({
    description: 'Admin email associated with the API token.',
    example: 'admin@acme.com',
  })
  @IsEmail()
  @Length(3, 254)
  email!: string;

  @ApiProperty({
    description: 'Zendesk API token from Admin Center → Apps and integrations → APIs → Zendesk API → enable Token Access.',
    example: 'aBcDeFgHiJkLmNoPqRsTuVwXyZ0123456789AbCdEfGh',
  })
  @IsString()
  @Length(20, 2048)
  apiToken!: string;
}
