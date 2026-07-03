import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsString, IsUrl, Matches, MaxLength } from 'class-validator';
import { RATE_REGEX } from './update-org-pro-service-config.dto.js';

export class UpdateProServiceQuoteSettingsDTO {
  // DTO-ARCH-009/QUAL-004: the shared-dto-08-F1 fix (RATE_REGEX, accepting
  // decimals up to 2 fractional digits — the backing numeric(10,2) precision)
  // was applied to the org-config DTO but missed here, so platform admins
  // could not set fractional default rates (e.g. '99.99') while per-org
  // overrides could.
  @ApiProperty({
    required: false,
    description: 'Default hourly rate low bound. Non-negative decimal with up to 2 fractional digits (e.g. "99.99").',
    example: '99.99',
  })
  @IsOptional() @Matches(RATE_REGEX, { message: 'defaultRateLowPerHour must be a non-negative decimal with up to 2 decimal places' })
  defaultRateLowPerHour?: string;

  @ApiProperty({
    required: false,
    description: 'Default hourly rate high bound. Non-negative decimal with up to 2 fractional digits (e.g. "150.50").',
    example: '150.50',
  })
  @IsOptional() @Matches(RATE_REGEX, { message: 'defaultRateHighPerHour must be a non-negative decimal with up to 2 decimal places' })
  defaultRateHighPerHour?: string;

  @ApiProperty({ required: false }) @IsOptional() @IsUrl({ require_protocol: true, protocols: ['https'] }) @MaxLength(500)
  webhookUrl?: string;

  @ApiProperty({ required: false, description: 'Write-only — never returned' })
  @IsOptional() @IsString()
  webhookSecret?: string;
}

export interface ProServiceQuoteSettingsRead {
  defaultRateLowPerHour: string | null;
  defaultRateHighPerHour: string | null;
  webhookUrl: string | null;
  hasWebhookSecret: boolean;
  updatedAt: string;
}
