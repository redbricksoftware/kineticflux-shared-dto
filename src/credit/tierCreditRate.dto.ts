import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsBoolean, IsEnum, IsInt, IsNumber, IsOptional, IsString, ValidateNested } from 'class-validator';
import { TierKeyENUM } from '../shared/enums/tierKey.enum.js';
import { MarginReadoutDTO } from './marginReadout.dto.js';

/**
 * Admin tier-rate authoring/publish response — mirrors token-svc's
 * `TierCreditRate` entity (create-draft / publish surfaces). `tierKey` is
 * the shared `TierKeyENUM`; `status` stays a plain string on the wire (the
 * token-svc-local `TierCreditRateStatusENUM` is not shared-dto-owned).
 */
export class TierCreditRateDTO {
  @ApiProperty({ description: 'Tier rate row id.', type: String, format: 'uuid' })
  @IsString()
  id!: string;

  @ApiProperty({ description: 'Tier identity.', enum: TierKeyENUM, example: TierKeyENUM.DEEP })
  @IsEnum(TierKeyENUM)
  tierKey!: TierKeyENUM;

  @ApiProperty({ description: 'Rate-card version for this tier.', example: '1.0' })
  @IsString()
  version!: string;

  @ApiProperty({ description: 'Lifecycle status: DRAFT | PUBLISHED | RETIRED.', example: 'DRAFT' })
  @IsString()
  status!: string;

  @ApiProperty({ description: 'LLM provider slug.', example: 'anthropic' })
  @IsString()
  provider!: string;

  @ApiProperty({ description: 'Provider model slug this rate is priced against.', example: 'claude-opus-5-6' })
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

  @ApiProperty({ description: 'Target blended margin, in basis points.', example: 15000 })
  @IsNumber()
  marginTargetBps!: number;

  @ApiProperty({ description: 'Floor blended margin, in basis points; publish is refused below this.', example: 12000 })
  @IsNumber()
  marginFloorBps!: number;

  @ApiProperty({ description: 'Blended margin snapshotted at publish time, in basis points; null pre-publish.', example: 14200, nullable: true, type: Number })
  @IsOptional()
  @IsNumber()
  computedBlendedMarginBps!: number | null;

  @ApiPropertyOptional({ description: 'model_prices row id snapshotted at publish time (immutable thereafter); null pre-publish.', nullable: true, type: String, format: 'uuid' })
  @IsOptional()
  @IsString()
  modelPriceIdAtPublish!: string | null;

  @ApiProperty({ description: 'Whether tenants are notified when this rate goes live.' })
  @IsBoolean()
  notifyTenants!: boolean;

  @ApiPropertyOptional({ description: 'Free-text note attached to a rate change.', nullable: true, type: String })
  @IsOptional()
  @IsString()
  rateChangeNote!: string | null;

  @ApiProperty({ description: 'ISO-8601 publish timestamp; null pre-publish.', nullable: true, type: String, format: 'date-time' })
  @IsOptional()
  @IsString()
  publishedAt!: string | null;

  @ApiProperty({ description: 'Identity of the publisher; null pre-publish.', nullable: true, type: String })
  @IsOptional()
  @IsString()
  publishedBy!: string | null;

  @ApiProperty({ description: 'ISO-8601 creation timestamp.', type: String, format: 'date-time' })
  @IsString()
  createdAt!: string;

  @ApiPropertyOptional({ description: 'One more with every change. Send it as `expectedRevision` to publish, or to edit, only what was read; absent from an older token-svc.', example: 1, type: Number })
  @IsOptional()
  @IsInt()
  revision?: number;
}

/**
 * Response of POST /admin/credit/tier-rates/:id/publish — the freshly-published
 * rate row plus the margin readout snapshotted at publish (see
 * admin-credit-pricing.controller.ts `publishTierRate`, which returns
 * `{ rate, marginReadout }`).
 */
export class PublishTierRateResponseDTO {
  @ApiProperty({ type: () => TierCreditRateDTO })
  @ValidateNested()
  @Type(() => TierCreditRateDTO)
  rate!: TierCreditRateDTO;

  @ApiProperty({ type: () => MarginReadoutDTO })
  @ValidateNested()
  @Type(() => MarginReadoutDTO)
  marginReadout!: MarginReadoutDTO;
}
