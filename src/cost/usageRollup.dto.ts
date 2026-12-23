import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsArray, IsEnum, IsNumberString, IsOptional, IsString, ValidateNested } from 'class-validator';
import { UsageSourceENUM } from '../shared/enums/usageSource.enum.js';

export class DailyUsageRollupDTO {
  @ApiProperty({ description: 'Date in YYYY-MM-DD format' })
  @IsString()
  date!: string;

  /**
   * LLM cents only — `flow_compute_events` carries no cents figure at all.
   * Retained through the credit transition; the credit fields below are the
   * ones that cover both meters.
   */
  @ApiProperty({ description: 'Total LLM cost in cents, BIGINT-safe stringified' })
  @IsNumberString({ no_symbols: true })
  totalCostCents!: string;

  /** LLM (`usage_events`) row count. Flow-compute rows are counted separately. */
  @ApiProperty({ description: 'LLM usage event count, BIGINT-safe stringified' })
  @IsNumberString({ no_symbols: true })
  eventCount!: string;

  @ApiPropertyOptional({ description: 'Events whose cost is unknown because their model has no price; the cost here leaves them out. BIGINT-safe stringified.' })
  @IsOptional()
  @IsNumberString({ no_symbols: true })
  unknownCostEventCount?: string;

  @ApiPropertyOptional({ description: 'llmCreditsMicro + flowComputeCreditsMicro, BIGINT-safe stringified micro-credits' })
  @IsOptional()
  @IsNumberString({ no_symbols: true })
  totalCreditsMicro?: string;

  @ApiPropertyOptional({ description: 'Micro-credits charged by LLM calls (usage_events), BIGINT-safe stringified' })
  @IsOptional()
  @IsNumberString({ no_symbols: true })
  llmCreditsMicro?: string;

  @ApiPropertyOptional({ description: 'Micro-credits charged by flow execution time (flow_compute_events), BIGINT-safe stringified' })
  @IsOptional()
  @IsNumberString({ no_symbols: true })
  flowComputeCreditsMicro?: string;

  @ApiPropertyOptional({ description: 'Flow-compute event count for the day, BIGINT-safe stringified' })
  @IsOptional()
  @IsNumberString({ no_symbols: true })
  flowComputeEventCount?: string;
}

export class DailyUsageRollupResponseDTO {
  @ApiProperty({ type: [DailyUsageRollupDTO] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => DailyUsageRollupDTO)
  items!: DailyUsageRollupDTO[];

  @ApiProperty({ description: 'Range start, ISO-8601' })
  @IsString()
  from!: string;

  @ApiProperty({ description: 'Range end, ISO-8601' })
  @IsString()
  to!: string;

  /**
   * Which meters this series covers. The daily series unions both, so a day
   * carrying only flow-compute charges still yields a row — before the union it
   * was invisible, which is what made a flow-compute-only org read as "$0.00".
   */
  @ApiPropertyOptional({ enum: UsageSourceENUM, isArray: true, description: 'Meters covered by this series' })
  @IsOptional()
  @IsArray()
  @IsEnum(UsageSourceENUM, { each: true })
  sources?: UsageSourceENUM[];
}
