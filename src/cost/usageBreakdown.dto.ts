import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsArray, IsEnum, IsNumberString, IsOptional, IsString, ValidateNested } from 'class-validator';
import { UsageBreakdownDimensionENUM } from '../shared/enums/usageBreakdownDimension.enum.js';

export class UsageBreakdownItemDTO {
  @ApiProperty({ description: 'Dimension key value (e.g. vendor slug, model id, flow run id)' })
  @IsString()
  key: string;

  @ApiProperty({ description: 'Human-readable label, or null if not resolvable', nullable: true, type: String })
  @IsOptional()
  @IsString()
  label: string | null;

  @ApiProperty({ description: 'Total cost in cents, BIGINT-safe stringified' })
  @IsNumberString({ no_symbols: true })
  totalCostCents: string;

  @ApiProperty({ description: 'Total event count, BIGINT-safe stringified' })
  @IsNumberString({ no_symbols: true })
  eventCount: string;
}

export class UsageBreakdownResponseDTO {
  @ApiProperty({ type: [UsageBreakdownItemDTO] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => UsageBreakdownItemDTO)
  items: UsageBreakdownItemDTO[];

  @ApiProperty({ description: 'Range start, ISO-8601' })
  @IsString()
  from: string;

  @ApiProperty({ description: 'Range end, ISO-8601' })
  @IsString()
  to: string;

  @ApiProperty({ enum: UsageBreakdownDimensionENUM, description: 'Dimension the breakdown is grouped by' })
  @IsEnum(UsageBreakdownDimensionENUM)
  by: UsageBreakdownDimensionENUM;
}
