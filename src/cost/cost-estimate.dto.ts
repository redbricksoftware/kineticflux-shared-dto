import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsArray, IsObject, IsOptional, IsString, Matches, ValidateNested } from 'class-validator';
import { IsFiniteNumberRecord } from '../shared/validators/finiteNumberRecord.validator.js';
import type { FlowGraph } from '../runs/flow.entity.js';

/**
 * Request-side sanity ceilings for the cost-estimator's numeric maps. They are
 * NOT the estimator's product limits — svc clamps loop iterations to 100_000
 * and warns — they exist so a value that could never describe a real graph is
 * refused as a 400 instead of riding into the cost arithmetic (where it becomes
 * an Infinity/NaN money string or an unbounded simulation loop).
 */
export const COST_ESTIMATE_MAX_SAMPLE_CHARS = 1_000_000_000;
export const COST_ESTIMATE_MAX_ITERATIONS = 1_000_000;

export class CostEstimateRequestDTO {
  @ApiProperty({ description: 'Inline flow graph being estimated. Same shape as Flow.data.', type: 'object', additionalProperties: true })
  @IsObject()
  flowData!: FlowGraph;

  @ApiProperty({ description: `Resolved char-size sample per vertex id. Each value must be a finite number in [0, ${COST_ESTIMATE_MAX_SAMPLE_CHARS}].`, type: 'object', additionalProperties: { type: 'number' } })
  @IsObject()
  @IsFiniteNumberRecord({ min: 0, max: COST_ESTIMATE_MAX_SAMPLE_CHARS })
  sampleSizesByVertexId!: Record<string, number>;

  @ApiPropertyOptional({ description: `Per-Loop iteration override. Each value must be a finite number in [0, ${COST_ESTIMATE_MAX_ITERATIONS}]; the estimator additionally clamps to 100000 and warns.`, type: 'object', additionalProperties: { type: 'number' } })
  @IsObject()
  @IsFiniteNumberRecord({ min: 0, max: COST_ESTIMATE_MAX_ITERATIONS })
  @IsOptional()
  iterationsByLoopVertexId?: Record<string, number>;

  @ApiPropertyOptional({ description: `Per-Agent expected-iteration override. Each value must be a finite number in [0, ${COST_ESTIMATE_MAX_ITERATIONS}].`, type: 'object', additionalProperties: { type: 'number' } })
  @IsObject()
  @IsFiniteNumberRecord({ min: 0, max: COST_ESTIMATE_MAX_ITERATIONS })
  @IsOptional()
  expectedIterationsByAgentVertexId?: Record<string, number>;
}

export class CostEstimateVertexDTO {
  @ApiProperty()
  @IsString()
  vertexId!: string;

  @ApiProperty()
  @IsString()
  componentName!: string;

  @ApiProperty({ description: 'numeric(12,6)-stringified low USD' })
  @IsString()
  @Matches(/^\d+(\.\d+)?$/, { message: 'lowUsd must be a non-negative decimal string (e.g. "0.000001")' })
  lowUsd!: string;

  @ApiProperty({ description: 'numeric(12,6)-stringified expected USD' })
  @IsString()
  @Matches(/^\d+(\.\d+)?$/, { message: 'expectedUsd must be a non-negative decimal string (e.g. "0.000002")' })
  expectedUsd!: string;

  @ApiProperty({ description: 'numeric(12,6)-stringified high USD' })
  @IsString()
  @Matches(/^\d+(\.\d+)?$/, { message: 'highUsd must be a non-negative decimal string (e.g. "0.000003")' })
  highUsd!: string;

  @ApiProperty({ nullable: true })
  @IsOptional()
  @IsString()
  resolvedModelId!: string | null;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  notes?: string;

  @ApiPropertyOptional({ description: 'LLM vendor slug (e.g., "anthropic", "openai") for Agent vertices.' })
  @IsOptional()
  @IsString()
  llmVendor?: string | null;

  @ApiPropertyOptional({ description: 'Estimated input token count, BIGINT-safe stringified.' })
  @IsOptional()
  @IsString()
  inputTokens?: string | null;

  @ApiPropertyOptional({ description: 'Estimated output token count, BIGINT-safe stringified.' })
  @IsOptional()
  @IsString()
  outputTokens?: string | null;

  @ApiPropertyOptional({ nullable: true })
  @IsOptional()
  agentExpectedIterations?: number | null;

  @ApiPropertyOptional({ nullable: true })
  @IsOptional()
  agentMaxIterations?: number | null;

  @ApiPropertyOptional({ nullable: true })
  @IsOptional()
  loopIterationsUsed?: number | null;

  @ApiPropertyOptional({ nullable: true, enum: ['override', 'sample', 'default'] })
  @IsOptional()
  @IsString()
  loopIterationsSource?: 'override' | 'sample' | 'default' | null;

  @ApiPropertyOptional({ nullable: true })
  @IsOptional()
  @IsString()
  cacheableInputTokens?: string | null;

  @ApiPropertyOptional({ nullable: true })
  @IsOptional()
  @IsString()
  freshInputTokens?: string | null;
}

export class CostEstimateTotalsDTO {
  @ApiProperty()
  @IsString()
  @Matches(/^\d+(\.\d+)?$/, { message: 'lowUsd must be a non-negative decimal string (e.g. "0.01")' })
  lowUsd!: string;

  @ApiProperty()
  @IsString()
  @Matches(/^\d+(\.\d+)?$/, { message: 'expectedUsd must be a non-negative decimal string (e.g. "0.02")' })
  expectedUsd!: string;

  @ApiProperty()
  @IsString()
  @Matches(/^\d+(\.\d+)?$/, { message: 'highUsd must be a non-negative decimal string (e.g. "0.03")' })
  highUsd!: string;
}

export class CostEstimateResponseDTO {
  @ApiProperty({ type: [CostEstimateVertexDTO] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CostEstimateVertexDTO)
  perVertex!: CostEstimateVertexDTO[];

  @ApiProperty({ type: CostEstimateTotalsDTO })
  @ValidateNested()
  @Type(() => CostEstimateTotalsDTO)
  total!: CostEstimateTotalsDTO;

  @ApiProperty({ type: [String] })
  @IsArray()
  @IsString({ each: true })
  warnings!: string[];
}

export class CostEstimateSampleSizesDTO {
  @ApiProperty({ type: 'object', additionalProperties: { type: 'number' } })
  @IsObject()
  sampleSizesByVertexId!: Record<string, number>;

  @ApiProperty({ nullable: true })
  @IsOptional()
  @IsString()
  sourcedFromRunId!: string | null;

  @ApiProperty({ type: 'object', additionalProperties: { type: 'number' } })
  @IsObject()
  sampleArrayLengthsByLoopVertexId!: Record<string, number>;
}
