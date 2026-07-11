import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsArray, IsEnum, IsInt, IsNumberString, IsOptional, Max, Min } from 'class-validator';
import { BillingModeENUM } from '../shared/enums/billingMode.enum.js';
import { CreditBillingPeriodENUM } from '../shared/enums/creditBillingPeriod.enum.js';

/**
 * GET response for an org's effective credit policy (Flux D Task 4's
 * `CreditPolicyService.getForOrg` — returns the built-in default shape when
 * no `org_credit_policy` row exists yet, so this DTO always resolves).
 */
export class CreditPolicyDTO {
  @ApiProperty() orgId!: string;
  @ApiProperty({ enum: BillingModeENUM, enumName: 'BillingModeENUM' }) billingMode!: BillingModeENUM;
  @ApiProperty({ enum: CreditBillingPeriodENUM, enumName: 'CreditBillingPeriodENUM' }) billingPeriod!: CreditBillingPeriodENUM;
  @ApiProperty({ type: String }) allotmentCredits!: string;
  @ApiProperty({ type: String, nullable: true }) overageCapCredits!: string | null;
  @ApiProperty({ type: Number }) rolloverPercent!: number;
  @ApiProperty({ type: [Number] }) thresholdPercents!: number[];
  @ApiProperty({ type: String, nullable: true }) negotiatedOverageRateMicroCents!: string | null;
}

/**
 * PATCH body for `CreditPolicyService.upsert` — a partial merge onto the
 * existing (or default) policy row. Field split (Flux D Task 9, svc proxy
 * RBAC): the billing-terms fields are PLATFORM_ADMIN-only; `thresholdPercents`
 * alone is ORG_BUDGET_MANAGE. token-svc itself enforces no RBAC split — it is
 * reached only via the admin key, so the split is svc's job at the proxy
 * layer.
 */
export class UpdateCreditPolicyDTO {
  // PLATFORM_ADMIN-only fields (enforced by the svc proxy layer — Task 9):
  @ApiPropertyOptional({ enum: BillingModeENUM }) @IsOptional() @IsEnum(BillingModeENUM) billingMode?: BillingModeENUM;
  @ApiPropertyOptional({ enum: CreditBillingPeriodENUM }) @IsOptional() @IsEnum(CreditBillingPeriodENUM) billingPeriod?: CreditBillingPeriodENUM;
  @ApiPropertyOptional({ type: String }) @IsOptional() @IsNumberString({ no_symbols: true }) allotmentCredits?: string;
  @ApiPropertyOptional({ type: String, nullable: true }) @IsOptional() @IsNumberString({ no_symbols: true }) overageCapCredits?: string | null;
  @ApiPropertyOptional({ type: Number }) @IsOptional() @IsInt() @Min(0) @Max(100) rolloverPercent?: number;
  @ApiPropertyOptional({ type: String, nullable: true }) @IsOptional() @IsNumberString({ no_symbols: true }) negotiatedOverageRateMicroCents?: string | null;
  // ORG_BUDGET_MANAGE field:
  @ApiPropertyOptional({ type: [Number] }) @IsOptional() @IsArray() @IsInt({ each: true }) @Min(1, { each: true }) @Max(99, { each: true }) thresholdPercents?: number[];
}
