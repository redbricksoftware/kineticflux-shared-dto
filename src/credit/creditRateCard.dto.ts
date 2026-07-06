import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsArray, IsEnum, IsNumber, IsString, ValidateNested } from 'class-validator';
import { TierKeyENUM } from '../shared/enums/tierKey.enum.js';

/**
 * A single PUBLISHED tier/version rate-card row — "1 credit buys N tokens of
 * each type" for one provider+model. All four *PerCredit fields are plain
 * integers on the server (TierCreditRate's columns are `integer`, not
 * `bigint`), so no BIGINT-safe string conversion is needed here (contrast
 * CreditBalanceDTO / CreditReconciliationRowDTO).
 */
export class CreditRateCardItemDTO {
  @ApiProperty({ description: 'Tier identity this rate card row belongs to.', enum: TierKeyENUM, example: TierKeyENUM.DEEP })
  @IsEnum(TierKeyENUM)
  tierKey!: TierKeyENUM;

  @ApiProperty({ description: 'Rate-card version for this tier (immutable once published).', example: '1.0' })
  @IsString()
  version!: string;

  @ApiProperty({ description: 'LLM provider slug.', example: 'anthropic' })
  @IsString()
  provider!: string;

  @ApiProperty({ description: 'Provider model slug this rate card row is priced against.', example: 'claude-opus-4-8' })
  @IsString()
  modelSlug!: string;

  @ApiProperty({ description: 'Input tokens purchasable by 1 credit.', example: 440 })
  @IsNumber()
  inPerCredit!: number;

  @ApiProperty({ description: 'Output tokens purchasable by 1 credit.', example: 88 })
  @IsNumber()
  outPerCredit!: number;

  @ApiProperty({ description: 'Cache-read tokens purchasable by 1 credit.', example: 4400 })
  @IsNumber()
  cacheReadPerCredit!: number;

  @ApiProperty({ description: 'Cache-write tokens purchasable by 1 credit.', example: 352 })
  @IsNumber()
  cacheWritePerCredit!: number;
}

/** Public, client-visible rate card — every PUBLISHED tier/version row. */
export class CreditRateCardDTO {
  @ApiProperty({ type: [CreditRateCardItemDTO] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreditRateCardItemDTO)
  items!: CreditRateCardItemDTO[];
}
