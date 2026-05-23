import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class ZendeskInstallationDTO {
  @ApiProperty({
    description: 'Zendesk installation primary key (UUID v7).',
    example: '6f1e2d3c-4b5a-4c6d-8e7f-0a1b2c3d4e5f',
    type: String,
    format: 'uuid',
  })
  zendeskInstallationId: string;

  @ApiProperty({
    description: 'Owning organization id.',
    example: '11111111-2222-3333-4444-555555555555',
    type: String,
    format: 'uuid',
  })
  organizationId: string;

  @ApiProperty({
    description: 'Zendesk account subdomain (e.g., "acmeinc" from acmeinc.zendesk.com).',
    example: 'acmeinc',
    type: String,
  })
  subdomain: string;

  @ApiProperty({
    description: 'Comma-separated list of scopes granted (e.g., "read write").',
    example: 'read write',
    type: String,
  })
  scopes: string;

  @ApiProperty({
    description: 'ISO 8601 timestamp when the tokens were initially obtained.',
    example: '2026-05-22T12:00:00.000Z',
    type: String,
    format: 'date-time',
  })
  obtainedAt: string;

  @ApiPropertyOptional({
    description: 'ISO 8601 timestamp when the refresh token was last rotated. Null if never refreshed.',
    example: '2026-05-25T10:30:00.000Z',
    type: String,
    format: 'date-time',
    nullable: true,
  })
  lastRefreshedAt: string | null;

  @ApiProperty({
    description: 'ISO 8601 timestamp when the installation was created.',
    example: '2026-05-22T12:00:00.000Z',
    type: String,
    format: 'date-time',
  })
  createdAt: string;

  @ApiProperty({
    description: 'ISO 8601 timestamp of the most recent update.',
    example: '2026-05-25T10:30:00.000Z',
    type: String,
    format: 'date-time',
  })
  updatedAt: string;
}
