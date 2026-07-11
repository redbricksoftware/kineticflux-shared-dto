import { ApiProperty } from '@nestjs/swagger';
import { IsNumberString, IsOptional, Matches } from 'class-validator';
import { BillingModeENUM } from '../shared/enums/billingMode.enum.js';
import { TokenBudgetBlockerENUM } from '../shared/enums/tokenBudgetBlocker.enum.js';

/**
 * Credit-denominated verdict (Flux D Task 5, `CreditGateService.creditVerdict`).
 * All bigint quantities are stringified at the response boundary, mirroring
 * `CreditBalanceDTO` (../credit/creditBalance.dto.ts). `remainingCredits` may
 * be a negative string once postpaid spend runs into the overage cap.
 */
export class CreditVerdictDTO {
  @ApiProperty({ description: 'True when the org has an org_credit_policy row or any live grant; false means nothing to enforce.', type: Boolean })
  configured!: boolean;

  @ApiProperty({ description: 'True when spentCredits is under effectiveLimitCredits for the current billing period.', type: Boolean })
  canProceed!: boolean;

  @ApiProperty({ enum: TokenBudgetBlockerENUM, enumName: 'TokenBudgetBlockerENUM', nullable: true, description: 'CREDITS when over the credit limit; null otherwise.' })
  blockedBy!: TokenBudgetBlockerENUM | null;

  @ApiProperty({ enum: BillingModeENUM, enumName: 'BillingModeENUM' })
  billingMode!: BillingModeENUM;

  @ApiProperty({ description: 'Configured allotment for the current period, BIGINT-safe stringified.', example: '1000' })
  @IsNumberString({ no_symbols: true })
  allotmentCredits!: string;

  @ApiProperty({ description: 'Live-grant sum (allotment + rollover + non-expiring top-ups, expired excluded), BIGINT-safe stringified.', example: '1000' })
  @IsNumberString({ no_symbols: true })
  grantedCredits!: string;

  @ApiProperty({ description: 'Spent this billing period (whole credits, floored in the client’s favor), BIGINT-safe stringified.', example: '250' })
  @IsNumberString({ no_symbols: true })
  spentCredits!: string;

  // Unlike the other bigint-string fields here, this one is signed: postpaid
  // spend running into the overage cap makes it genuinely negative (e.g.
  // allotment 100 / spend 110 -> "-10" with canProceed still true). Plain
  // IsNumberString({ no_symbols: true }) compiles to /^[0-9]+$/ and would
  // reject that leading '-', so this field alone uses an explicit signed
  // pattern.
  @ApiProperty({ description: 'grantedCredits − spentCredits; may be negative once postpaid overage is in use, BIGINT-safe stringified.', example: '750' })
  @Matches(/^-?\d+$/)
  remainingCredits!: string;

  @ApiProperty({ description: 'Postpaid overage cap (whole credits), BIGINT-safe stringified; null for prepaid or when unset.', type: String, nullable: true, example: '200' })
  @IsOptional()
  @IsNumberString({ no_symbols: true })
  overageCapCredits!: string | null;

  @ApiProperty({ description: 'grantedCredits + overage cap (prepaid: equals grantedCredits), BIGINT-safe stringified.', example: '1200' })
  @IsNumberString({ no_symbols: true })
  effectiveLimitCredits!: string;
}
