import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { EvalRunKindENUM } from '../shared/enums/eval-run-kind.enum';
import { EvalRunStatusENUM } from '../shared/enums/eval-run-status.enum';

export class RunDTO {
  @ApiProperty({ format: 'uuid' })
  id!: string;

  @ApiProperty({ format: 'uuid' })
  testCaseId!: string;

  @ApiProperty({ type: 'object', additionalProperties: true })
  testCaseSnapshot!: unknown;

  @ApiProperty({ enum: EvalRunKindENUM })
  kind!: EvalRunKindENUM;

  @ApiPropertyOptional({ nullable: true })
  triggeredByUserId!: string | null;

  @ApiProperty({ enum: EvalRunStatusENUM })
  status!: EvalRunStatusENUM;

  @ApiProperty()
  totalCells!: number;

  @ApiProperty()
  completedCells!: number;

  @ApiProperty()
  passedCells!: number;

  @ApiProperty()
  failedCells!: number;

  @ApiProperty()
  erroredCells!: number;

  @ApiProperty()
  totalCostUsd!: number;

  @ApiPropertyOptional({ nullable: true })
  startedAt!: Date | null;

  @ApiPropertyOptional({ nullable: true })
  completedAt!: Date | null;

  @ApiProperty()
  createdAt!: Date;
}
