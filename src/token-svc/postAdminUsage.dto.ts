import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsUUID, IsOptional, IsEnum, IsString, IsBoolean, MaxLength } from 'class-validator';
import { PostUsageDTO } from './usageEvent.dto.js';
import { ProviderSourceENUM } from '../shared/enums/providerSource.enum.js';
import { TierKeyENUM } from '../shared/enums/tierKey.enum.js';

/**
 * Admin-scoped usage POST. Used by internal services that authenticate as
 * admin and pass the target org as a body parameter.
 *
 * See: meta/docs/superpowers/specs/2026-05-21-agent-runtime-cache-tokens-and-post-run-cost-design.md §6.9
 */
export class PostAdminUsageDTO extends PostUsageDTO {
  @ApiProperty({
    description: 'Target organization id; required because admin auth has no implicit org.',
    type: String,
    format: 'uuid',
  })
  @IsUUID()
  orgId!: string;

  @ApiPropertyOptional({
    enum: ProviderSourceENUM,
    description:
      'Billing source: KF_TIER (charge Flux Credits at the given tier), BYO (client key — waived, cost still recorded), ' +
      'PLATFORM (platform-funded — cost recorded at actual price AND credits consumed), or PLATFORM_COST_CENTER ' +
      '(platform-funded and absorbed — cost recorded at actual price, NO credits consumed). Admin-only.',
  })
  @IsOptional()
  @IsEnum(ProviderSourceENUM)
  providerSource?: ProviderSourceENUM;

  @ApiPropertyOptional({
    enum: TierKeyENUM,
    description: 'Capability tier to charge (with tierVersion) when providerSource=KF_TIER.',
  })
  @IsOptional()
  @IsEnum(TierKeyENUM)
  tierKey?: TierKeyENUM;

  @ApiPropertyOptional({ description: 'Published tier-rate version, e.g. "1.0".', type: String, maxLength: 16 })
  @IsOptional()
  @IsString()
  @MaxLength(16)
  tierVersion?: string;

  @ApiPropertyOptional({ description: 'True when this usage is the bundled Assistant (credits waived, cost still recorded).', type: Boolean })
  @IsOptional()
  @IsBoolean()
  assistant?: boolean;
}
