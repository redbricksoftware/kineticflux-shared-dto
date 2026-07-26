import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsInt, IsOptional, IsString, Matches, Max, MaxLength, Min, registerDecorator, ValidationOptions } from 'class-validator';
import { McpServerModeENUM } from '../../shared/enums/mcpServer.enum.js';
import { MCP_DESCRIPTION_MAX_LENGTH, MCP_SERVER_RESERVED_SLUGS, MCP_SERVER_SLUG_REGEX } from '../mcpServer.constants.js';

const RESERVED: string[] = [...MCP_SERVER_RESERVED_SLUGS];

function IsNotReservedSlug(opts?: ValidationOptions) {
  return function (object: object, propertyName: string) {
    registerDecorator({
      name: 'isNotReservedSlug',
      target: object.constructor,
      propertyName,
      options: opts,
      validator: {
        validate: (v: unknown) => typeof v !== 'string' || !RESERVED.includes(v),
        defaultMessage: () => `slug must not be one of: ${RESERVED.join(', ')}`,
      },
    });
  };
}

export class CreateMcpServerDTO {
  @ApiProperty({ maxLength: 120 })
  @IsString()
  @MaxLength(120)
  name!: string;

  @ApiPropertyOptional({ description: 'Server-suggested from name when omitted.' })
  @IsOptional()
  @IsString()
  @Matches(MCP_SERVER_SLUG_REGEX, { message: 'slug must match ^[a-z][a-z0-9-]{1,63}$' })
  @IsNotReservedSlug()
  slug?: string;

  @ApiPropertyOptional({ maxLength: MCP_DESCRIPTION_MAX_LENGTH })
  @IsOptional()
  @IsString()
  @MaxLength(MCP_DESCRIPTION_MAX_LENGTH)
  description?: string;

  @ApiPropertyOptional({ enum: McpServerModeENUM })
  @IsOptional()
  @IsEnum(McpServerModeENUM)
  mode?: McpServerModeENUM;

  @ApiPropertyOptional({ minimum: 1000, maximum: 120000 })
  @IsOptional()
  @IsInt()
  @Min(1000)
  @Max(120000)
  syncTimeoutMs?: number;
}
