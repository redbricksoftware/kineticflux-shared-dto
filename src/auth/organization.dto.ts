import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Transform, Type } from 'class-transformer';
import { IsBoolean, IsIn, IsInt, IsOptional, IsString, Matches, Max, Min, MinLength } from 'class-validator';

const SLUG_REGEX = /^[a-z0-9](?:[a-z0-9-]{0,62}[a-z0-9])?$/;

export class CreateOrganizationDTO {
  @ApiProperty({ description: 'Display name.' })
  @IsString()
  @MinLength(1)
  name: string;

  @ApiPropertyOptional({
    description: 'URL-safe slug. Lowercase letters, digits, hyphens. Auto-derived from name if omitted.',
  })
  @IsString()
  @IsOptional()
  @Matches(SLUG_REGEX, { message: 'slug must match /^[a-z0-9]([a-z0-9-]{0,62}[a-z0-9])?$/' })
  slug?: string;
}

export class UpdateOrganizationDTO {
  @ApiPropertyOptional() @IsString() @IsOptional() @MinLength(1) name?: string;

  @ApiPropertyOptional()
  @IsString()
  @IsOptional()
  @Matches(SLUG_REGEX, { message: 'slug must match /^[a-z0-9]([a-z0-9-]{0,62}[a-z0-9])?$/' })
  slug?: string;

  @ApiPropertyOptional() @IsBoolean() @IsOptional() isActive?: boolean;
}

export class ListOrgsQueryDTO {
  @ApiPropertyOptional({ description: 'Substring match against name and slug (case-insensitive).' })
  @IsString()
  @IsOptional()
  search?: string;

  @ApiPropertyOptional({ enum: ['true', 'false'], description: "String 'true' / 'false' from URL query params." })
  @IsIn(['true', 'false'])
  @IsOptional()
  @Transform(({ value }) => (value === undefined ? value : String(value)))
  isActive?: 'true' | 'false';

  @ApiPropertyOptional({ minimum: 1, default: 1 })
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @IsOptional()
  page?: number;

  @ApiPropertyOptional({ minimum: 1, maximum: 200, default: 20 })
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(200)
  @IsOptional()
  pageSize?: number;
}

export class OrganizationSummaryDTO {
  @ApiProperty() organizationId: string;
  @ApiProperty() name: string;
  @ApiProperty() slug: string;
  @ApiProperty() isActive: boolean;
  @ApiProperty({ description: 'Count of active memberships.' })
  memberCount: number;
  @ApiProperty({ description: 'ISO timestamp from standardFields.createdDate.' })
  createdAt: string;
}

export class ListOrgsResponseDTO {
  @ApiProperty({ type: () => OrganizationSummaryDTO, isArray: true })
  items: OrganizationSummaryDTO[];
  @ApiProperty() total: number;
  @ApiProperty() page: number;
  @ApiProperty() pageSize: number;
}
