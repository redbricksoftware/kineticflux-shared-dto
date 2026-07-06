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
import { Type } from 'class-transformer';
import { IsArray, IsEnum, IsNumber, IsString, ValidateNested } from 'class-validator';
import { TierKeyENUM } from '../shared/enums/tierKey.enum.js';
/**
 * A single PUBLISHED tier/version rate-card row — "1 credit buys N tokens of
 * each type" for one provider+model. All four *PerCredit fields are plain
 * integers on the server (TierCreditRate's columns are `integer`, not
 * `bigint`), so no BIGINT-safe string conversion is needed here (contrast
 * CreditBalanceDTO / CreditReconciliationRowDTO).
 */
export class CreditRateCardItemDTO {
    tierKey;
    version;
    provider;
    modelSlug;
    inPerCredit;
    outPerCredit;
    cacheReadPerCredit;
    cacheWritePerCredit;
}
__decorate([
    ApiProperty({ description: 'Tier identity this rate card row belongs to.', enum: TierKeyENUM, example: TierKeyENUM.DEEP }),
    IsEnum(TierKeyENUM),
    __metadata("design:type", String)
], CreditRateCardItemDTO.prototype, "tierKey", void 0);
__decorate([
    ApiProperty({ description: 'Rate-card version for this tier (immutable once published).', example: '1.0' }),
    IsString(),
    __metadata("design:type", String)
], CreditRateCardItemDTO.prototype, "version", void 0);
__decorate([
    ApiProperty({ description: 'LLM provider slug.', example: 'anthropic' }),
    IsString(),
    __metadata("design:type", String)
], CreditRateCardItemDTO.prototype, "provider", void 0);
__decorate([
    ApiProperty({ description: 'Provider model slug this rate card row is priced against.', example: 'claude-opus-4-8' }),
    IsString(),
    __metadata("design:type", String)
], CreditRateCardItemDTO.prototype, "modelSlug", void 0);
__decorate([
    ApiProperty({ description: 'Input tokens purchasable by 1 credit.', example: 440 }),
    IsNumber(),
    __metadata("design:type", Number)
], CreditRateCardItemDTO.prototype, "inPerCredit", void 0);
__decorate([
    ApiProperty({ description: 'Output tokens purchasable by 1 credit.', example: 88 }),
    IsNumber(),
    __metadata("design:type", Number)
], CreditRateCardItemDTO.prototype, "outPerCredit", void 0);
__decorate([
    ApiProperty({ description: 'Cache-read tokens purchasable by 1 credit.', example: 4400 }),
    IsNumber(),
    __metadata("design:type", Number)
], CreditRateCardItemDTO.prototype, "cacheReadPerCredit", void 0);
__decorate([
    ApiProperty({ description: 'Cache-write tokens purchasable by 1 credit.', example: 352 }),
    IsNumber(),
    __metadata("design:type", Number)
], CreditRateCardItemDTO.prototype, "cacheWritePerCredit", void 0);
/** Public, client-visible rate card — every PUBLISHED tier/version row. */
export class CreditRateCardDTO {
    items;
}
__decorate([
    ApiProperty({ type: [CreditRateCardItemDTO] }),
    IsArray(),
    ValidateNested({ each: true }),
    Type(() => CreditRateCardItemDTO),
    __metadata("design:type", Array)
], CreditRateCardDTO.prototype, "items", void 0);
