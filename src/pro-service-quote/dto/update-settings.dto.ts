import { ApiProperty } from '@nestjs/swagger';
import { IsNumberString, IsOptional, IsString, IsUrl, MaxLength } from 'class-validator';

export class UpdateProServiceQuoteSettingsDTO {
  @ApiProperty({ required: false }) @IsOptional() @IsNumberString({ no_symbols: true })
  defaultRateLowPerHour?: string;

  @ApiProperty({ required: false }) @IsOptional() @IsNumberString({ no_symbols: true })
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
