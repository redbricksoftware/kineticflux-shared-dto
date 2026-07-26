import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsEnum, IsInt, IsOptional, IsString, Matches, Max, MaxLength, Min, ValidateIf } from 'class-validator';
import { McpServerModeENUM } from '../../shared/enums/mcpServer.enum.js';
import { MCP_DESCRIPTION_MAX_LENGTH, MCP_SERVER_SLUG_REGEX } from '../mcpServer.constants.js';

export class UpdateMcpServerDTO {
  @ApiPropertyOptional() @IsOptional() @IsString() @MaxLength(120) name?: string;

  @ApiPropertyOptional({ nullable: true, maxLength: MCP_DESCRIPTION_MAX_LENGTH })
  @IsOptional()
  @ValidateIf((_, v) => v !== null)
  @IsString()
  @MaxLength(MCP_DESCRIPTION_MAX_LENGTH)
  description?: string | null;

  @ApiPropertyOptional({ enum: McpServerModeENUM }) @IsOptional() @IsEnum(McpServerModeENUM) mode?: McpServerModeENUM;

  @ApiPropertyOptional({ minimum: 1000, maximum: 120000 })
  @IsOptional()
  @IsInt()
  @Min(1000)
  @Max(120000)
  syncTimeoutMs?: number;

  @ApiPropertyOptional() @IsOptional() @IsBoolean() isEnabled?: boolean;

  @ApiPropertyOptional({ description: 'Rename the canonical URL (breaks existing connections).' })
  @IsOptional()
  @IsString()
  @Matches(MCP_SERVER_SLUG_REGEX)
  slug?: string;

  @ApiPropertyOptional({ description: 'Required true when changing slug.' })
  @IsOptional()
  @IsBoolean()
  confirmBreakingSlugChange?: boolean;
}
