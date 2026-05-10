import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsArray,
  IsBoolean,
  IsEmail,
  IsInt,
  IsOptional,
  IsString,
  IsUrl,
  Max,
  MaxLength,
  Min,
  MinLength,
} from 'class-validator';

export class UpdateOrgWebhooksDTO {
  @ApiPropertyOptional({ description: 'Alert webhook URL (HTTPS).', example: 'https://hooks.example.com/alerts', type: String })
  @IsUrl({ require_protocol: true, protocols: ['https'] })
  @IsOptional()
  alertWebhookUrl?: string;

  @ApiPropertyOptional({ description: 'HMAC-SHA256 secret for alert webhook (32–256 chars).', type: String, minLength: 32, maxLength: 256 })
  @IsString()
  @IsOptional()
  @MinLength(32)
  @MaxLength(256)
  alertWebhookSecret?: string;

  @ApiPropertyOptional({ description: 'Billing-export webhook URL (HTTPS).', example: 'https://hooks.example.com/billing', type: String })
  @IsUrl({ require_protocol: true, protocols: ['https'] })
  @IsOptional()
  billingWebhookUrl?: string;

  @ApiPropertyOptional({ description: 'HMAC-SHA256 secret for billing webhook (32–256 chars).', type: String, minLength: 32, maxLength: 256 })
  @IsString()
  @IsOptional()
  @MinLength(32)
  @MaxLength(256)
  billingWebhookSecret?: string;

  @ApiPropertyOptional({ description: 'Recipients for cap alerts and billing-export emails.', type: [String], example: ['ops@acme.com'] })
  @IsArray()
  @IsOptional()
  @IsEmail({}, { each: true })
  emailRecipients?: string[];

  @ApiPropertyOptional({ description: 'Day of month for the monthly billing export (1-28).', example: 1, type: Number, minimum: 1, maximum: 28 })
  @IsInt()
  @IsOptional()
  @Min(1)
  @Max(28)
  billingExportDayOfMonth?: number;
}

export class OrgWebhooksDTO {
  @ApiProperty({ description: 'Owning org id.', type: String, format: 'uuid' })
  orgId!: string;

  @ApiPropertyOptional({ description: 'Alert webhook URL.', type: String, nullable: true })
  alertWebhookUrl!: string | null;

  @ApiProperty({ description: 'True when an alert-webhook secret has been set (the secret itself is never returned).', type: Boolean })
  alertWebhookConfigured!: boolean;

  @ApiPropertyOptional({ description: 'Billing-export webhook URL.', type: String, nullable: true })
  billingWebhookUrl!: string | null;

  @ApiProperty({ description: 'True when a billing-webhook secret has been set.', type: Boolean })
  billingWebhookConfigured!: boolean;

  @ApiProperty({ description: 'Recipients for cap alerts and billing-export emails.', type: [String], example: ['ops@acme.com'] })
  emailRecipients!: string[];

  @ApiProperty({ description: 'Day of month for the monthly billing export.', example: 1, type: Number })
  billingExportDayOfMonth!: number;
}
