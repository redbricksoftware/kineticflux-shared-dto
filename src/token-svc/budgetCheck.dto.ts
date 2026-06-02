import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsBoolean,
  IsDefined,
  IsEnum,
  IsNumberString,
  IsOptional,
  IsString,
  Length,
  Matches,
  MaxLength,
  ValidateNested,
} from 'class-validator';
import { TokenBudgetBlockerENUM } from '../shared/enums/tokenBudgetBlocker.enum.js';

const tokenOpts = { description: 'Integer token count (BIGINT-safe string).', type: String, example: '1000' };

export class EstimateDTO {
  @ApiProperty(tokenOpts)
  @IsDefined()
  @IsNumberString({ no_symbols: true })
  @MaxLength(18)
  inputTokens!: string;

  @ApiProperty(tokenOpts)
  @IsDefined()
  @IsNumberString({ no_symbols: true })
  @MaxLength(18)
  outputTokens!: string;

  @ApiPropertyOptional(tokenOpts)
  @IsOptional()
  @IsNumberString({ no_symbols: true })
  @MaxLength(18)
  cacheWriteTokens?: string;

  @ApiPropertyOptional(tokenOpts)
  @IsOptional()
  @IsNumberString({ no_symbols: true })
  @MaxLength(18)
  cacheReadTokens?: string;
}

export class BudgetCheckDTO {
  // llm / model are only required WHEN an estimate is supplied. A bare
  // POST /budget/check {} is a valid "what's my balance" query — svc uses it
  // to drive the usage widget. Service-layer guard re-validates when estimate
  // is present.
  @ApiPropertyOptional({ description: 'LLM slug. Required when estimate is provided.', example: 'anthropic', type: String })
  @IsOptional()
  @IsString()
  llm?: string;

  @ApiPropertyOptional({ description: 'Model slug. Required when estimate is provided.', example: 'claude-sonnet-4-6', type: String })
  @IsOptional()
  @IsString()
  model?: string;

  @ApiPropertyOptional({ description: 'Optional estimate to weigh in the verdict.', type: () => EstimateDTO })
  @IsOptional()
  @ValidateNested()
  @Type(() => EstimateDTO)
  estimate?: EstimateDTO;
}

export class BudgetRemainingDTO {
  @ApiPropertyOptional({ description: 'Cents remaining for the daily cap; null if no daily cap.', type: String, nullable: true })
  day!: string | null;

  @ApiPropertyOptional({ description: 'Cents remaining for the weekly cap; null if no weekly cap.', type: String, nullable: true })
  week!: string | null;

  @ApiPropertyOptional({ description: 'Cents remaining for the monthly cap; null if no monthly cap.', type: String, nullable: true })
  month!: string | null;

  @ApiPropertyOptional({ description: 'Cents remaining for the yearly cap; null if no yearly cap.', type: String, nullable: true })
  year!: string | null;
}

export class BudgetVerdictDTO {
  @ApiProperty({ description: 'True when the org has a budget config row; false means no cap enforced.', type: Boolean })
  @IsBoolean()
  configured!: boolean;

  @ApiProperty({ description: 'True when the call may proceed under all configured caps.', type: Boolean })
  @IsBoolean()
  canProceed!: boolean;

  @ApiProperty({ description: 'True when current spend (plus estimate, if any) crosses any configured warning threshold.', type: Boolean })
  @IsBoolean()
  warningTriggered!: boolean;

  @ApiPropertyOptional({ description: 'Period that would be exceeded; null when canProceed is true.', enum: TokenBudgetBlockerENUM, enumName: 'TokenBudgetBlockerENUM', nullable: true })
  @IsOptional()
  @IsEnum(TokenBudgetBlockerENUM)
  blockedBy!: TokenBudgetBlockerENUM | null;

  @ApiProperty({ description: 'ISO-4217 currency code.', example: 'USD', type: String })
  @IsString()
  @Length(3, 3)
  @Matches(/^[A-Z]{3}$/)
  currency!: string;

  @ApiProperty({ description: 'Estimated cents for the supplied estimate; "0" when no estimate was provided.', type: String, example: '12345' })
  estimatedCostCents!: string;

  @ApiProperty({ description: 'Remaining cents per period.', type: () => BudgetRemainingDTO })
  remaining!: BudgetRemainingDTO;
}
