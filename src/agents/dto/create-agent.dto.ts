import { IsOptional, IsString, MaxLength, MinLength, IsArray, ArrayMaxSize } from 'class-validator';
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
  @ApiPropertyOptional({ type: [String], description: 'CIDR list. Empty/omitted = any IP.' })
  egressIpAllowlist?: string[];
}
