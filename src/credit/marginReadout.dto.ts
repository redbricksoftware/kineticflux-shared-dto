import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsBoolean, IsNumber, ValidateNested } from 'class-validator';

/** Per-token-type cost, in micro-cents, of buying exactly 1 credit at the current rate + peg. */
export class CostPerCreditMicroCentsDTO {
  @ApiProperty({ description: 'Micro-cents of provider cost per credit of input tokens.', example: 2250 })
  @IsNumber()
  input!: number;

  @ApiProperty({ description: 'Micro-cents of provider cost per credit of output tokens.', example: 11250 })
  @IsNumber()
  output!: number;

  @ApiProperty({ description: 'Micro-cents of provider cost per credit of cache-read tokens.', example: 225 })
  @IsNumber()
  cacheRead!: number;

  @ApiProperty({ description: 'Micro-cents of provider cost per credit of cache-write tokens.', example: 2812 })
  @IsNumber()
  cacheWrite!: number;
}

/** Per-token-type margin, in basis points, of the current rate vs. the peg. */
export class PerTypeMarginBpsDTO {
  @ApiProperty({ description: 'Margin, in basis points, on input tokens.', example: 78000 })
  @IsNumber()
  input!: number;

  @ApiProperty({ description: 'Margin, in basis points, on output tokens.', example: 89000 })
  @IsNumber()
  output!: number;

  @ApiProperty({ description: 'Margin, in basis points, on cache-read tokens.', example: 97700 })
  @IsNumber()
  cacheRead!: number;

  @ApiProperty({ description: 'Margin, in basis points, on cache-write tokens.', example: 71600 })
  @IsNumber()
  cacheWrite!: number;
}

/**
 * Margin readout for a tier rate card — works both pre- and post-publish.
 * When `hasPrice` is false (no model price on file yet), every numeric field
 * is zeroed rather than the endpoint throwing.
 */
export class MarginReadoutDTO {
  @ApiProperty({ type: () => CostPerCreditMicroCentsDTO })
  @ValidateNested()
  @Type(() => CostPerCreditMicroCentsDTO)
  costPerCreditMicroCents!: CostPerCreditMicroCentsDTO;

  @ApiProperty({ type: () => PerTypeMarginBpsDTO })
  @ValidateNested()
  @Type(() => PerTypeMarginBpsDTO)
  perTypeMarginBps!: PerTypeMarginBpsDTO;

  @ApiProperty({ description: 'Blended margin across all four token types, in basis points.', example: 14200 })
  @IsNumber()
  blendedMarginBps!: number;

  @ApiProperty({ description: 'Whether a model price was on file to compute this readout against.' })
  @IsBoolean()
  hasPrice!: boolean;
}
