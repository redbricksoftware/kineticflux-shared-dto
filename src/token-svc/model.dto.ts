import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsOptional, IsString, Length, Matches } from 'class-validator';

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export class CreateModelDTO {
  @ApiProperty({ description: 'Owning LLM id.', type: String, format: 'uuid' })
  @IsString()
  @Matches(UUID_PATTERN)
  llmId!: string;

  @ApiProperty({ description: 'Model slug (unique within an LLM).', example: 'claude-sonnet-4-6', type: String, minLength: 1, maxLength: 200 })
  @IsString()
  @Length(1, 200)
  @Matches(/^[a-z0-9._-]+$/)
  slug!: string;

  @ApiProperty({ description: 'Display name.', example: 'Claude Sonnet 4.6', type: String, minLength: 1, maxLength: 200 })
  @IsString()
  @Length(1, 200)
  displayName!: string;
}

export class ModelRowDTO {
  @ApiProperty({ description: 'Model id.', type: String, format: 'uuid' })
  id!: string;

  @ApiProperty({ description: 'Owning LLM id.', type: String, format: 'uuid' })
  llmId!: string;

  @ApiProperty({ description: 'Model slug.', example: 'claude-sonnet-4-6', type: String })
  slug!: string;

  @ApiProperty({ description: 'Display name.', example: 'Claude Sonnet 4.6', type: String })
  displayName!: string;

  @ApiProperty({ description: 'When false the model is hidden from new pickers.', example: true, type: Boolean })
  @IsBoolean()
  isActive!: boolean;

  @ApiPropertyOptional({ description: 'Retirement timestamp.', type: String, format: 'date-time', nullable: true })
  @IsOptional()
  retiredAt!: string | null;
}
