import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsEnum, IsOptional, IsString, Matches, MaxLength, ValidateIf } from 'class-validator';
import { McpServerFlowKindENUM } from '../../shared/enums/mcpServerFlow.enum.js';
import { MCP_TOOL_NAME_REGEX } from '../mcpServerFlow.constants.js';

export class UpsertMcpServerFlowDTO {
  @ApiProperty({ enum: McpServerFlowKindENUM })
  @IsEnum(McpServerFlowKindENUM)
  kind!: McpServerFlowKindENUM;

  @ApiPropertyOptional({ nullable: true, description: 'Override; NULL = default.' })
  @IsOptional()
  @ValidateIf((_, v) => v !== null)
  @IsString()
  @MaxLength(64)
  @Matches(MCP_TOOL_NAME_REGEX, { message: 'toolName must match ^[a-z][a-z0-9_]*$' })
  toolName?: string | null;

  @ApiPropertyOptional({ nullable: true })
  @IsOptional()
  @ValidateIf((_, v) => v !== null)
  @IsString()
  toolDescription?: string | null;

  @ApiPropertyOptional() @IsOptional() @IsBoolean() enabled?: boolean;
}
