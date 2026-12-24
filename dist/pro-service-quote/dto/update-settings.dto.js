var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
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
    defaultRateLowPerHour;
    defaultRateHighPerHour;
    webhookUrl;
    webhookSecret;
}
__decorate([
    ApiProperty({
        required: false,
        description: 'Default hourly rate low bound. Non-negative decimal with up to 2 fractional digits (e.g. "99.99"). null clears it.',
        nullable: true,
        type: String,
        example: '99.99',
    }),
    IsOptional(),
    Matches(RATE_REGEX, { message: 'defaultRateLowPerHour must be a non-negative decimal with up to 2 decimal places' }),
    __metadata("design:type", Object)
], UpdateProServiceQuoteSettingsDTO.prototype, "defaultRateLowPerHour", void 0);
__decorate([
    ApiProperty({
        required: false,
        description: 'Default hourly rate high bound. Non-negative decimal with up to 2 fractional digits (e.g. "150.50"). null clears it.',
        nullable: true,
        type: String,
        example: '150.50',
    }),
    IsOptional(),
    Matches(RATE_REGEX, { message: 'defaultRateHighPerHour must be a non-negative decimal with up to 2 decimal places' }),
    __metadata("design:type", Object)
], UpdateProServiceQuoteSettingsDTO.prototype, "defaultRateHighPerHour", void 0);
__decorate([
    ApiProperty({ required: false, nullable: true, type: String, description: 'null clears it: quotes are no longer delivered' }),
    IsOptional(),
    IsUrl({ require_protocol: true, protocols: ['https'] }),
    MaxLength(500),
    __metadata("design:type", Object)
], UpdateProServiceQuoteSettingsDTO.prototype, "webhookUrl", void 0);
__decorate([
    ApiProperty({ required: false, nullable: true, type: String, description: 'Write-only — never returned. null clears it: quotes are no longer delivered' }),
    IsOptional(),
    IsString(),
    __metadata("design:type", Object)
], UpdateProServiceQuoteSettingsDTO.prototype, "webhookSecret", void 0);
