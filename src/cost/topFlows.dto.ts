import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsArray, IsEnum, IsInt, IsNumberString, IsOptional, IsString, IsUUID, Min, ValidateNested } from 'class-validator';
import { UsageSourceENUM } from '../shared/enums/usageSource.enum.js';

export class TopFlowItemDTO {
  @ApiProperty({ description: 'Flow UUID' })
  @IsUUID()
  flowId!: string;

  @ApiProperty({ description: 'Flow name, or null if flow has been deleted', nullable: true, type: String })
  @IsOptional()
  @IsString()
  flowName!: string | null;

  /** LLM cents only — flow-compute charges have no cents figure. */
  @ApiProperty({ description: 'Total LLM cost in cents, BIGINT-safe stringified' })
  @IsNumberString({ no_symbols: true })
  totalCostCents!: string;

  /**
   * Distinct flow runs contributing to this row. Counts a run once even when it
   * charged both meters, so it stays a run count rather than an event count.
   */
  @ApiProperty({ description: 'Total run count, BIGINT-safe stringified' })
  @IsNumberString({ no_symbols: true })
  runCount!: string;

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
}

export class TopFlowsResponseDTO {
  @ApiProperty({ type: [TopFlowItemDTO] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => TopFlowItemDTO)
  items!: TopFlowItemDTO[];

  @ApiProperty({ description: 'Range start, ISO-8601' })
  @IsString()
  from!: string;

  @ApiProperty({ description: 'Range end, ISO-8601' })
  @IsString()
  to!: string;

  @ApiProperty({ description: 'Maximum number of top flows returned', minimum: 1 })
  @IsInt()
  @Min(1)
  limit!: number;

  /**
   * Which meters the underlying flow-run aggregation covered. Both, since a
   * flow run is the one dimension `flow_compute_events` can be grouped by.
   */
  @ApiPropertyOptional({ enum: UsageSourceENUM, isArray: true, description: 'Meters covered by this ranking' })
  @IsOptional()
  @IsArray()
  @IsEnum(UsageSourceENUM, { each: true })
  sources?: UsageSourceENUM[];
}
