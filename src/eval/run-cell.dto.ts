import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { EvalProviderENUM } from '../shared/enums/eval-provider.enum';
import { EvalRunCellStatusENUM } from '../shared/enums/eval-run-cell-status.enum';

export class RunCellDTO {
  @ApiProperty({ format: 'uuid' })
  id!: string;

  @ApiProperty({ format: 'uuid' })
  runId!: string;

  @ApiProperty({ enum: EvalProviderENUM })
  provider!: EvalProviderENUM;

  @ApiProperty()
  modelId!: string;

  @ApiProperty({ enum: EvalRunCellStatusENUM })
  status!: EvalRunCellStatusENUM;

  @ApiPropertyOptional({ nullable: true })
  capturedOutput!: string | null;

  @ApiPropertyOptional({ nullable: true, type: 'object', additionalProperties: true })
  capturedJson!: unknown | null;

  @ApiPropertyOptional({ nullable: true, type: 'object', additionalProperties: true, description: '{equivalent: bool, reasoning: string}' })
  judgeVerdict!: unknown | null;

  @ApiPropertyOptional({ nullable: true, type: 'object', additionalProperties: true, description: '{missingKeys, extraKeys, diffPaths}' })
  diffSummary!: unknown | null;

  @ApiProperty()
  tokensIn!: number;

  @ApiProperty()
  tokensOut!: number;

  @ApiProperty()
  latencyMs!: number;

  @ApiPropertyOptional({ nullable: true })
  costUsd!: number | null;

  @ApiPropertyOptional({ nullable: true })
  errorCode!: string | null;

  @ApiPropertyOptional({ nullable: true })
  errorMessage!: string | null;

  @ApiProperty()
  attempt!: number;

  @ApiProperty()
  createdAt!: Date;

  @ApiPropertyOptional({ nullable: true })
  completedAt!: Date | null;
}

/**
 * Table-view variant — omits heavy payload fields (capturedOutput, capturedJson,
 * judgeVerdict, diffSummary). Used by the Runs list to keep responses lean.
 */
export class RunCellSummaryDTO {
  @ApiProperty({ format: 'uuid' })
  id!: string;

  @ApiProperty({ format: 'uuid' })
  runId!: string;

  @ApiProperty({ enum: EvalProviderENUM })
  provider!: EvalProviderENUM;

  @ApiProperty()
  modelId!: string;

  @ApiProperty({ enum: EvalRunCellStatusENUM })
  status!: EvalRunCellStatusENUM;

  @ApiProperty()
  tokensIn!: number;

  @ApiProperty()
  tokensOut!: number;

  @ApiProperty()
  latencyMs!: number;

  @ApiPropertyOptional({ nullable: true })
  costUsd!: number | null;

  @ApiPropertyOptional({ nullable: true })
  errorCode!: string | null;

  @ApiPropertyOptional({ nullable: true })
  errorMessage!: string | null;

  @ApiProperty()
  attempt!: number;

  @ApiProperty()
  createdAt!: Date;

  @ApiPropertyOptional({ nullable: true })
  completedAt!: Date | null;
}
