import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsOptional, IsString, Matches, MinLength } from 'class-validator';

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
