import { ApiProperty } from '@nestjs/swagger';
import { IsISO8601, IsString, IsUUID, Matches } from 'class-validator';

export class CreateZendeskInstallationDTO {
  @ApiProperty({
    description: 'Zendesk account subdomain (e.g., "acmeinc" from acmeinc.zendesk.com). Must be lowercase alphanumeric with optional hyphens, 1-63 characters.',
    example: 'acmeinc',
    type: String,
  })
  @IsString()
  @Matches(/^[a-z0-9][a-z0-9-]{0,61}[a-z0-9]$|^[a-z0-9]$/, {
    message: 'subdomain must be lowercase alphanumeric with optional hyphens, 1-63 characters',
  })
  subdomain: string;

  @ApiProperty({
    description: 'Reference to the SecretRef row holding the encrypted access token. Required and immutable.',
    example: '7f4d2a3b-9b1d-4a3b-8e2f-0a1b2c3d4e5f',
    type: String,
    format: 'uuid',
  })
  @IsUUID()
  accessTokenRefId: string;

  @ApiProperty({
    description: 'Reference to the SecretRef row holding the encrypted refresh token. Required and immutable (OAuth-only).',
    example: '8e5e3b4c-0c2e-5b4c-9f3f-1b2c3d4e5f60',
    type: String,
    format: 'uuid',
  })
  @IsUUID()
  refreshTokenRefId: string;

  @ApiProperty({
    description: 'Comma-separated list of scopes granted by the OAuth token (e.g., "read write").',
    example: 'read write',
    type: String,
  })
  @IsString()
  scopes: string;

  @ApiProperty({
    description: 'ISO 8601 timestamp when the tokens were initially obtained.',
    example: '2026-05-22T12:00:00.000Z',
    type: String,
    format: 'date-time',
  })
  @IsISO8601()
  obtainedAt: string;
}
