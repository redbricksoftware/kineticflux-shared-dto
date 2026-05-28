import { IsOptional, IsString, MaxLength, MinLength, IsArray, ArrayMaxSize, ValidateBy } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateAgentDto {
  @IsString()
  @MinLength(1)
  @MaxLength(120)
  @ApiProperty()
  name!: string;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  @ApiPropertyOptional()
  description?: string;

  @IsOptional()
  @IsArray()
  @ArrayMaxSize(20)
  @IsString({ each: true })
  @ValidateBy({
    name: 'isCidrList',
    validator: {
      validate: (value: unknown) => {
        if (!Array.isArray(value)) return false;
        const ipaddr = require('ipaddr.js');
        return value.every((v: unknown) => {
          if (typeof v !== 'string') return false;
          try {
            ipaddr.parseCIDR(v);
            return true;
          } catch {
            return false;
          }
        });
      },
      defaultMessage: () => 'each entry must be a CIDR (e.g., 10.0.0.0/8)',
    },
  })
  @ApiPropertyOptional({ type: [String], description: 'CIDR list. Empty/omitted = any IP.' })
  egressIpAllowlist?: string[];
}
