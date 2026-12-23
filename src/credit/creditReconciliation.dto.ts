import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsInt, IsNumber, IsNumberString, IsOptional, IsString, Min } from 'class-validator';

/**
 * A single realized-margin reconciliation row: revenue (credits actually
 * charged, valued at the peg) vs. actual provider cost, for one grouping key
 * (tier / org / period). The admin recon endpoint returns a bare ARRAY of
 * these rows (no `items` wrapper) — see admin-credit-recon.controller.ts.
 */
export class CreditReconciliationRowDTO {
  @ApiProperty({ description: 'Grouping key value (tier key, org id, or period label, depending on ?groupBy).', example: 'DEEP' })
  @IsString()
  key!: string;

  @ApiProperty({ description: 'Micro-credits charged in this group, BIGINT-safe stringified.', example: '125000000' })
  @IsNumberString({ no_symbols: true })
  creditsMicro!: string;

  @ApiProperty({ description: 'Actual provider cost in cents for this group, BIGINT-safe stringified.', example: '98' })
  @IsNumberString({ no_symbols: true })
  costCents!: string;

  @ApiProperty({ description: 'Revenue in micro-cents (credits valued at the peg) for this group, BIGINT-safe stringified.', example: '1237500' })
  @IsNumberString({ no_symbols: true })
  revenueMicroCents!: string;

  @ApiProperty({ description: 'Realized margin for this group, in basis points.', example: 14200 })
  @IsNumber()
  realizedMarginBps!: number;

  @ApiPropertyOptional({ description: 'Events of this group with an unknown cost, which costCents and the margin leave out.', example: 0 })
  @IsOptional()
  @IsInt()
  @Min(0)
  unknownCostEventCount?: number;
}
