import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsArray, IsEnum, IsNumberString, IsOptional, IsString, ValidateNested } from 'class-validator';
import { UsageBreakdownDimensionENUM } from '../shared/enums/usageBreakdownDimension.enum.js';
import { UsageSourceENUM } from '../shared/enums/usageSource.enum.js';

export class UsageBreakdownItemDTO {
  @ApiProperty({ description: 'Dimension key value (e.g. vendor slug, model id, flow run id)' })
  @IsString()
  key!: string;

  @ApiProperty({ description: 'Human-readable label, or null if not resolvable', nullable: true, type: String })
  @IsOptional()
  @IsString()
  label!: string | null;

  /** LLM cents only — flow-compute charges have no cents figure. */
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

  /** Always '0' on a VENDOR or MODEL breakdown — see `UsageBreakdownResponseDTO.sources`. */
  @ApiPropertyOptional({ description: 'Micro-credits charged by flow execution time (flow_compute_events), BIGINT-safe stringified' })
  @IsOptional()
  @IsNumberString({ no_symbols: true })
  flowComputeCreditsMicro?: string;

  @ApiPropertyOptional({ description: 'Flow-compute event count for this key, BIGINT-safe stringified' })
  @IsOptional()
  @IsNumberString({ no_symbols: true })
  flowComputeEventCount?: string;
}

export class UsageBreakdownResponseDTO {
  @ApiProperty({ type: [UsageBreakdownItemDTO] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => UsageBreakdownItemDTO)
  items!: UsageBreakdownItemDTO[];

  @ApiProperty({ description: 'Range start, ISO-8601' })
  @IsString()
  from!: string;

  @ApiProperty({ description: 'Range end, ISO-8601' })
  @IsString()
  to!: string;

  @ApiProperty({ enum: UsageBreakdownDimensionENUM, description: 'Dimension the breakdown is grouped by' })
  @IsEnum(UsageBreakdownDimensionENUM)
  by!: UsageBreakdownDimensionENUM;

  /**
   * Which meters this breakdown covers — dimension-dependent, and the reason a
   * caller must not read a zero here as "spent nothing on flow compute".
   *
   * `FLOW_RUN_ID` unions both meters (a flow run has a first-class
   * `flow_compute_events.flow_run_id`). `VENDOR` and `MODEL` are `[LLM]` only:
   * a flow-compute event has no model, so there is nothing to group it under.
   */
  @ApiPropertyOptional({ enum: UsageSourceENUM, isArray: true, description: 'Meters covered by this breakdown; VENDOR/MODEL are LLM-only' })
  @IsOptional()
  @IsArray()
  @IsEnum(UsageSourceENUM, { each: true })
  sources?: UsageSourceENUM[];
}
