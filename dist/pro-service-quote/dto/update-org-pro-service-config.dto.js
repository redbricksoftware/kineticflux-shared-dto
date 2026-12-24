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
import { IsOptional, Matches } from 'class-validator';
/**
 * shared-dto-08-F1: @IsNumberString({ no_symbols: true }) rejects decimal strings
 * (e.g. '99.99') because no_symbols treats the decimal point as a symbol. But the
 * backing column is numeric(10,2) — it stores two decimal places — so whole-dollar-only
 * rates were an unintended DTO constraint.
 *
 * Replaced with a @Matches pattern that accepts non-negative decimals with up to 2
 * fractional digits, matching the DB precision.
 *
 * DTO-ARCH-009/QUAL-004: exported so the sibling platform-settings DTO
 * (update-settings.dto.ts) shares this fix instead of re-introducing the same
 * @IsNumberString bug against its own numeric(10,2) rate columns.
 */
export const RATE_REGEX = /^\d+(\.\d{1,2})?$/;
export class UpdateOrgProServiceConfigDTO {
    rateLowPerHour;
    rateHighPerHour;
}
__decorate([
    ApiProperty({
        required: false,
        description: 'Hourly rate low bound. Non-negative decimal with up to 2 fractional digits (e.g. "99.99"). null clears it: the default applies.',
        nullable: true,
        type: String,
        example: '99.99',
    }),
    IsOptional(),
    Matches(RATE_REGEX, { message: 'rateLowPerHour must be a non-negative decimal with up to 2 decimal places' }),
    __metadata("design:type", Object)
], UpdateOrgProServiceConfigDTO.prototype, "rateLowPerHour", void 0);
__decorate([
    ApiProperty({
        required: false,
        description: 'Hourly rate high bound. Non-negative decimal with up to 2 fractional digits (e.g. "150.50"). null clears it: the default applies.',
        nullable: true,
        type: String,
        example: '150.50',
    }),
    IsOptional(),
    Matches(RATE_REGEX, { message: 'rateHighPerHour must be a non-negative decimal with up to 2 decimal places' }),
    __metadata("design:type", Object)
], UpdateOrgProServiceConfigDTO.prototype, "rateHighPerHour", void 0);
