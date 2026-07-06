import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsNumber, IsOptional, IsString } from 'class-validator';

/**
 * Admin tier-rate authoring/publish response — mirrors token-svc's
 * `TierCreditRate` entity (create-draft / publish surfaces). `tierKey` and
 * `status` are plain strings on the wire (TierKeyENUM / the token-svc-local
 * TierCreditRateStatusENUM respectively) rather than shared enum types,
 * since the status enum is not shared-dto-owned.
 */
export class TierCreditRateDTO {
  @ApiProperty({ description: 'Tier rate row id.', type: String, format: 'uuid' })
  @IsString()
  id!: string;

  @ApiProperty({ description: 'Tier identity (TierKeyENUM value).', example: 'DEEP' })
  @IsString()
  tierKey!: string;

  @ApiProperty({ description: 'Rate-card version for this tier.', example: '1.0' })
  @IsString()
  version!: string;

  @ApiProperty({ description: 'Lifecycle status: DRAFT | PUBLISHED | RETIRED.', example: 'DRAFT' })
  @IsString()
  status!: string;

  @ApiProperty({ description: 'LLM provider slug.', example: 'anthropic' })
  @IsString()
  provider!: string;

  @ApiProperty({ description: 'Provider model slug this rate is priced against.', example: 'claude-opus-4-8' })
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
}
