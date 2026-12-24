import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsUUID,
  IsOptional,
  IsEnum,
  IsString,
  IsBoolean,
  IsDateString,
  IsNotEmpty,
  IsNumberString,
  IsObject,
  MaxLength,
} from 'class-validator';
import type { PostUsageDTO as SdkPostUsageDTO } from '@redbricksoftware/token-svc-sdk/types';
import { ProviderSourceENUM } from '../shared/enums/providerSource.enum.js';
import { TierKeyENUM } from '../shared/enums/tierKey.enum.js';

const tokenOpts = { description: 'Integer token count (BIGINT-safe string).', type: String, example: '1000' };

/**
 * Admin-scoped usage POST. Used by internal services that authenticate as
 * admin and pass the target org as a body parameter.
 *
 * Implements `@redbricksoftware/token-svc-sdk/types`'s `PostUsageDTO` so the
 * wire contract stays compile-time pinned without pulling NestJS decorators
 * into the standalone SDK.
 *
 * See: meta/docs/superpowers/specs/2026-05-21-agent-runtime-cache-tokens-and-post-run-cost-design.md §6.9
 */
export class PostAdminUsageDTO implements SdkPostUsageDTO {
  @ApiProperty({ description: 'Caller-supplied event label (e.g. agent name).', type: String, maxLength: 200, example: 'agent-run' })
  @IsNotEmpty()
  @IsString()
  @MaxLength(200)
  name!: string;

  @ApiPropertyOptional({ description: 'Free-text description.', type: String, maxLength: 2000 })
  @IsOptional()
  @IsString()
  @MaxLength(2000)
  description?: string;

  @ApiProperty({ description: 'Client-supplied event time (ISO 8601).', type: String, format: 'date-time', example: '2026-05-09T00:00:00.000Z' })
  @IsDateString()
  occurredAt!: string;

  @ApiProperty({ description: 'LLM vendor slug.', type: String, example: 'anthropic' })
  @IsNotEmpty()
  @IsString()
  @MaxLength(64)
  llm!: string;

  @ApiProperty({ description: 'Model slug (unique within the LLM).', type: String, example: 'claude-sonnet-5-6' })
  @IsNotEmpty()
  @IsString()
  @MaxLength(64)
  model!: string;

  @ApiProperty(tokenOpts)
  @IsNumberString({ no_symbols: true })
  @MaxLength(18)
  inputTokens!: string;

  @ApiProperty(tokenOpts)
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

  @ApiPropertyOptional({
    description: 'Audio duration in seconds (decimal allowed) for per-second-billed STT models. Non-token billable unit.',
    type: String,
    example: '12.5',
  })
  @IsOptional()
  @IsNumberString({ no_symbols: false })
  @MaxLength(18)
  durationSec?: string;

  @ApiPropertyOptional({
    description: 'Character count for per-character-billed TTS models. Non-token billable unit.',
    type: String,
    example: '1840',
  })
  @IsOptional()
  @IsNumberString({ no_symbols: true })
  @MaxLength(18)
  characterCount?: string;

  @ApiPropertyOptional({ description: 'Caller-supplied idempotency key.', type: String, maxLength: 200 })
  @IsOptional()
  @IsString()
  @MaxLength(200)
  idempotencyKey?: string;

  @ApiPropertyOptional({ description: 'Free-form metadata; persisted verbatim.', type: 'object', additionalProperties: true })
  @IsOptional()
  @IsObject()
  metadata?: Record<string, unknown>;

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
