import { ApiProperty } from '@nestjs/swagger';
import { IsNumberString } from 'class-validator';

/**
 * Org credit balance (grants − spent, floored). All four fields are `bigint`
 * micro-credit/credit quantities on the server (`CreditLedgerService`) —
 * stringified at the response boundary the same way token-svc's money
 * fields are (see cost/usageRollup.dto.ts).
 */
export class CreditBalanceDTO {
  @ApiProperty({ description: 'Total credits granted to the org, BIGINT-safe stringified.', example: '1000' })
  @IsNumberString({ no_symbols: true })
  grantedCredits!: string;

  @ApiProperty({ description: 'Total micro-credits spent (1 credit = 1_000_000 micro-credits), BIGINT-safe stringified.', example: '250000000' })
  @IsNumberString({ no_symbols: true })
  spentMicro!: string;

  @ApiProperty({ description: 'Spent credits, floored from spentMicro (rounds in the client’s favor), BIGINT-safe stringified.', example: '250' })
  @IsNumberString({ no_symbols: true })
  spentCredits!: string;

  @ApiProperty({ description: 'Remaining credits (grantedCredits − spentCredits, floored at 0), BIGINT-safe stringified.', example: '750' })
  @IsNumberString({ no_symbols: true })
  remainingCredits!: string;
}
