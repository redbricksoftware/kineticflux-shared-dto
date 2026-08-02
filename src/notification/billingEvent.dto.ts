import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  ArrayMaxSize,
  IsArray,
  IsEmail,
  IsEnum,
  IsObject,
  IsOptional,
  IsString,
  IsUUID,
  MaxLength,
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

  @ApiPropertyOptional({
    description:
      'Producer-minted idempotency id for this logical billing event (SVC-BUG-111). When present, ' +
      "svc's deriveBillingEventKey uses it verbatim (`id:<eventId>`) as the dedupe key instead of " +
      'falling back to a content hash of organizationId/type/title/body/data — making retries exact ' +
      'rather than best-effort. token-svc stamps this on send; omit only for legacy/ad-hoc callers.',
    type: String,
    format: 'uuid',
  })
  @IsOptional()
  @IsUUID()
  eventId?: string;

  @ApiProperty({ enum: NotificationTypeENUM, enumName: 'NotificationTypeENUM', description: 'Notification type this event maps to.' })
  @IsEnum(NotificationTypeENUM)
  type!: NotificationTypeENUM;

  @ApiProperty({ description: 'Short title for the resulting notification(s).', type: String })
  @IsString()
  @MaxLength(255)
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

  @ApiPropertyOptional({
    description:
      'Explicit recipient user ids within organizationId; when omitted, svc resolves the default ' +
      'recipient set for type. Capped at 100 (SVC-BUG-113) — an unbounded array turns per-recipient ' +
      'fan-out (one Notification row + claim per id) into an oversized transaction.',
    type: [String],
  })
  @IsOptional()
  @IsArray()
  @ArrayMaxSize(100)
  @IsUUID('all', { each: true })
  recipientUserIds?: string[];

  @ApiPropertyOptional({
    description:
      'Explicit email addresses to also notify (in addition to any in-app recipients). Capped at 20 ' +
      '(SVC-BUG-113), matching the existing bound on the org-configured Organization.emailRecipients ' +
      'list (token-svc update-webhooks.dto.ts) this field is usually populated from.',
    type: [String],
  })
  @IsOptional()
  @IsArray()
  @ArrayMaxSize(20)
  @IsEmail({}, { each: true })
  emailRecipients?: string[];
}
