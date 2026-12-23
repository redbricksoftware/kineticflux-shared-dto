import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsString, IsUrl, Matches, MaxLength } from 'class-validator';
import { RATE_REGEX } from './update-org-pro-service-config.dto.js';

/** A field that is left out stays as it is; null clears it. (shared-dto-011-03) */
export class UpdateProServiceQuoteSettingsDTO {
  // DTO-ARCH-009/QUAL-004: the shared-dto-08-F1 fix (RATE_REGEX, accepting
  // decimals up to 2 fractional digits — the backing numeric(10,2) precision)
  // was applied to the org-config DTO but missed here, so platform admins
  // could not set fractional default rates (e.g. '99.99') while per-org
  // overrides could.
  @ApiProperty({
    required: false,
    description: 'Default hourly rate low bound. Non-negative decimal with up to 2 fractional digits (e.g. "99.99"). null clears it.',
    nullable: true,
    type: String,
    example: '99.99',
  })
  @IsOptional() @Matches(RATE_REGEX, { message: 'defaultRateLowPerHour must be a non-negative decimal with up to 2 decimal places' })
  defaultRateLowPerHour?: string | null;

  @ApiProperty({
    required: false,
    description: 'Default hourly rate high bound. Non-negative decimal with up to 2 fractional digits (e.g. "150.50"). null clears it.',
    nullable: true,
    type: String,
    example: '150.50',
  })
  @IsOptional() @Matches(RATE_REGEX, { message: 'defaultRateHighPerHour must be a non-negative decimal with up to 2 decimal places' })
  defaultRateHighPerHour?: string | null;

  @ApiProperty({ required: false, nullable: true, type: String, description: 'null clears it: quotes are no longer delivered' }) @IsOptional() @IsUrl({ require_protocol: true, protocols: ['https'] }) @MaxLength(500)
  webhookUrl?: string | null;

  @ApiProperty({ required: false, nullable: true, type: String, description: 'Write-only — never returned. null clears it: quotes are no longer delivered' })
  @IsOptional() @IsString()
  webhookSecret?: string | null;
}

export interface ProServiceQuoteSettingsRead {
  defaultRateLowPerHour: string | null;
  defaultRateHighPerHour: string | null;
  webhookUrl: string | null;
  hasWebhookSecret: boolean;
  updatedAt: string;
}
