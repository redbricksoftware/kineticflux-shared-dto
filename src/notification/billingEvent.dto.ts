import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsArray,
  IsEmail,
  IsEnum,
  IsObject,
  IsOptional,
  IsString,
  IsUUID,
} from 'class-validator';
import { MaxJsonSize } from '../shared/validators/maxJsonSize.validator.js';
import { NotificationTypeENUM } from '../shared/enums/notificationType.enum.js';

/**
 * Internal bridge body: token-svc → svc, POSTed when a billing-relevant
 * event (credit threshold crossed, credit cutoff hit, overage, tier rate
 * change) needs to fan out to in-app + email notifications. svc resolves
 * `recipientUserIds`/`emailRecipients` against each recipient's
 * `NotificationPreferencesDTO` (honoring `disabledTypes`) before persisting
 * `Notification` rows / sending SES email. Not exposed to the browser.
 */
export class BillingEventDTO {
  @ApiProperty({ description: 'Organization the event pertains to.', type: String, format: 'uuid' })
  @IsUUID()
  organizationId!: string;

  @ApiProperty({ enum: NotificationTypeENUM, enumName: 'NotificationTypeENUM', description: 'Notification type this event maps to.' })
  @IsEnum(NotificationTypeENUM)
  type!: NotificationTypeENUM;

  @ApiProperty({ description: 'Short title for the resulting notification(s).', type: String })
  @IsString()
  title!: string;

  @ApiProperty({ description: 'Longer body text for the resulting notification(s).', type: String })
  @IsString()
  body!: string;

  @ApiPropertyOptional({
    description:
      'Producer-defined structured payload copied onto each Notification.data. ' +
      'MUST NOT contain secrets or PII — this payload is persisted unredacted and rendered ' +
      'in-app/email to the recipient; credit numbers and event metadata only.',
    type: 'object',
    additionalProperties: true,
  })
  @IsOptional()
  @IsObject()
  @MaxJsonSize(64 * 1024)
  data?: Record<string, unknown>;

  @ApiPropertyOptional({ description: 'Explicit recipient user ids within organizationId; when omitted, svc resolves the default recipient set for type.', type: [String] })
  @IsOptional()
  @IsArray()
  @IsUUID('all', { each: true })
  recipientUserIds?: string[];

  @ApiPropertyOptional({ description: 'Explicit email addresses to also notify (in addition to any in-app recipients).', type: [String] })
  @IsOptional()
  @IsArray()
  @IsEmail({}, { each: true })
  emailRecipients?: string[];
}
