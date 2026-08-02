var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { ArrayMaxSize, IsArray, IsEmail, IsEnum, IsObject, IsOptional, IsString, IsUUID, MaxLength, } from 'class-validator';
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
    organizationId;
    eventId;
    type;
    title;
    body;
    data;
    recipientUserIds;
    emailRecipients;
}
__decorate([
    ApiProperty({ description: 'Organization the event pertains to.', type: String, format: 'uuid' }),
    IsUUID(),
    __metadata("design:type", String)
], BillingEventDTO.prototype, "organizationId", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Producer-minted idempotency id for this logical billing event (SVC-BUG-111). When present, ' +
            "svc's deriveBillingEventKey uses it verbatim (`id:<eventId>`) as the dedupe key instead of " +
            'falling back to a content hash of organizationId/type/title/body/data — making retries exact ' +
            'rather than best-effort. token-svc stamps this on send; omit only for legacy/ad-hoc callers.',
        type: String,
        format: 'uuid',
    }),
    IsOptional(),
    IsUUID(),
    __metadata("design:type", String)
], BillingEventDTO.prototype, "eventId", void 0);
__decorate([
    ApiProperty({ enum: NotificationTypeENUM, enumName: 'NotificationTypeENUM', description: 'Notification type this event maps to.' }),
    IsEnum(NotificationTypeENUM),
    __metadata("design:type", String)
], BillingEventDTO.prototype, "type", void 0);
__decorate([
    ApiProperty({ description: 'Short title for the resulting notification(s).', type: String }),
    IsString(),
    MaxLength(255),
    __metadata("design:type", String)
], BillingEventDTO.prototype, "title", void 0);
__decorate([
    ApiProperty({ description: 'Longer body text for the resulting notification(s).', type: String }),
    IsString(),
    __metadata("design:type", String)
], BillingEventDTO.prototype, "body", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Producer-defined structured payload copied onto each Notification.data. ' +
            'MUST NOT contain secrets or PII — this payload is persisted unredacted and rendered ' +
            'in-app/email to the recipient; credit numbers and event metadata only.',
        type: 'object',
        additionalProperties: true,
    }),
    IsOptional(),
    IsObject(),
    MaxJsonSize(64 * 1024),
    __metadata("design:type", Object)
], BillingEventDTO.prototype, "data", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Explicit recipient user ids within organizationId; when omitted, svc resolves the default ' +
            'recipient set for type. Capped at 100 (SVC-BUG-113) — an unbounded array turns per-recipient ' +
            'fan-out (one Notification row + claim per id) into an oversized transaction.',
        type: [String],
    }),
    IsOptional(),
    IsArray(),
    ArrayMaxSize(100),
    IsUUID('all', { each: true }),
    __metadata("design:type", Array)
], BillingEventDTO.prototype, "recipientUserIds", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Explicit email addresses to also notify (in addition to any in-app recipients). Capped at 20 ' +
            '(SVC-BUG-113), matching the existing bound on the org-configured Organization.emailRecipients ' +
            'list (token-svc update-webhooks.dto.ts) this field is usually populated from.',
        type: [String],
    }),
    IsOptional(),
    IsArray(),
    ArrayMaxSize(20),
    IsEmail({}, { each: true }),
    __metadata("design:type", Array)
], BillingEventDTO.prototype, "emailRecipients", void 0);
