import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Transform, Type } from 'class-transformer';
import { ArrayMaxSize, IsArray, IsBoolean, IsEmail, IsIn, IsInt, IsOptional, IsString, Matches, Max, MaxLength, Min, MinLength } from 'class-validator';

const SLUG_REGEX = /^[a-z0-9](?:[a-z0-9-]{0,62}[a-z0-9])?$/;

export class CreateOrganizationDTO {
  @ApiProperty({
    description: 'Display name shown in the UI.',
    example: 'Acme Inc.',
    type: String,
    minLength: 1,
  })
  @IsString()
  @MinLength(1)
  @MaxLength(255)
  name!: string;

  @ApiPropertyOptional({
    description: 'URL-safe slug. Lowercase letters, digits, hyphens. Auto-derived from name if omitted.',
    example: 'acme-inc',
    type: String,
  })
  @IsString()
  @IsOptional()
  @MinLength(2)
  @Matches(SLUG_REGEX, { message: 'slug must match /^[a-z0-9]([a-z0-9-]{0,62}[a-z0-9])?$/' })
  slug?: string;
}

export class UpdateOrganizationDTO {
  @ApiPropertyOptional({
    description: 'Display name shown in the UI.',
    example: 'Acme Inc.',
    type: String,
    minLength: 1,
  })
  @IsString()
  @IsOptional()
  @MinLength(1)
  @MaxLength(255)
  name?: string;

  @ApiPropertyOptional({
    description: 'URL-safe slug. Lowercase letters, digits, hyphens.',
    example: 'acme-inc',
    type: String,
  })
  @IsString()
  @IsOptional()
  @MinLength(2)
  @Matches(SLUG_REGEX, { message: 'slug must match /^[a-z0-9]([a-z0-9-]{0,62}[a-z0-9])?$/' })
  slug?: string;

  @ApiPropertyOptional({
    description: 'Whether the organization is active. An inactive one starts no runs; its members can still sign in, and runs in progress finish.',
    example: true,
    type: Boolean,
  })
  @IsBoolean()
  @IsOptional()
  isActive?: boolean;

  @ApiPropertyOptional({
    description:
      'Emails notified when any flow in this org fails. Up to 20 addresses. Email delivery is not yet wired — stored only.',
    example: ['oncall@acme.com', 'eng-manager@acme.com'],
    type: [String],
  })
  @IsOptional()
  @IsArray()
  @ArrayMaxSize(20)
  @IsEmail({}, { each: true })
  @MaxLength(254, { each: true })
  flowFailureContacts?: string[];

  @ApiPropertyOptional({
    description:
      'Optional identifier linking this organization to a record in an external system (CRM, ticketing, PS tracking). Free-form, up to 128 characters. Pass null to clear.',
    example: 'ACME-001',
    type: String,
    nullable: true,
  })
  @IsOptional()
  @IsString()
  @MaxLength(128)
  externalOrgId?: string | null;
}

export class ListOrgsQueryDTO {
  @ApiPropertyOptional({
    description: 'Substring match against name and slug (case-insensitive).',
    example: 'acme',
    type: String,
  })
  @IsString()
  @IsOptional()
  search?: string;

  @ApiPropertyOptional({
    description: "Filter by active state. String 'true' / 'false' from URL query params.",
    enum: ['true', 'false'],
    example: 'true',
  })
  @IsIn(['true', 'false'])
  @IsOptional()
  @Transform(({ value }) => (value === undefined ? value : String(value)))
  isActive?: 'true' | 'false';

  @ApiPropertyOptional({
    description: '1-based page number.',
    example: 1,
    type: Number,
    minimum: 1,
    default: 1,
  })
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @IsOptional()
  page?: number;

  @ApiPropertyOptional({
    description: 'Items per page (1..200).',
    example: 20,
    type: Number,
    minimum: 1,
    maximum: 200,
    default: 20,
  })
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(200)
  @IsOptional()
  pageSize?: number;
}

export class OrganizationSummaryDTO {
  @ApiProperty({
    description: 'Stable UUID for this organization.',
    example: '4d3b1f2a-9b1c-4f3e-8d6e-1c2a3b4c5d6e',
    type: String,
    format: 'uuid',
  })
  organizationId!: string;

  @ApiProperty({
    description: 'Display name.',
    example: 'Acme Inc.',
    type: String,
  })
  name!: string;

  @ApiProperty({
    description: 'URL-safe slug, unique across all organizations.',
    example: 'acme-inc',
    type: String,
  })
  slug!: string;

  @ApiProperty({
    description: 'Whether the organization is active.',
    example: true,
    type: Boolean,
  })
  isActive!: boolean;

  @ApiProperty({
    description: 'Count of active memberships.',
    example: 12,
    type: Number,
  })
  memberCount!: number;

  @ApiProperty({
    description: 'ISO timestamp from standardFields.createdDate.',
    example: '2026-05-09T12:34:56.789Z',
    type: String,
    format: 'date-time',
  })
  createdAt!: string;
}

export class ListOrgsResponseDTO {
  @ApiProperty({
    type: () => OrganizationSummaryDTO,
    isArray: true,
    description: 'Page of organizations matching the query.',
  })
  items!: OrganizationSummaryDTO[];

  @ApiProperty({
    description: 'Total org count across all pages.',
    example: 42,
    type: Number,
  })
  total!: number;

  @ApiProperty({
    description: 'Current page number (echoed from query).',
    example: 1,
    type: Number,
  })
  page!: number;

  @ApiProperty({
    description: 'Page size used for this response.',
    example: 20,
    type: Number,
  })
  pageSize!: number;
}
