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
import { Type } from 'class-transformer';
import { IsBoolean, IsEnum, IsInt, IsNumber, IsOptional, IsString, ValidateNested } from 'class-validator';
import { TierKeyENUM } from '../shared/enums/tierKey.enum.js';
import { MarginReadoutDTO } from './marginReadout.dto.js';
/**
 * Admin tier-rate authoring/publish response — mirrors token-svc's
 * `TierCreditRate` entity (create-draft / publish surfaces). `tierKey` is
 * the shared `TierKeyENUM`; `status` stays a plain string on the wire (the
 * token-svc-local `TierCreditRateStatusENUM` is not shared-dto-owned).
 */
export class TierCreditRateDTO {
    id;
    tierKey;
    version;
    status;
    provider;
    modelSlug;
    inPerCredit;
    outPerCredit;
    cacheReadPerCredit;
    cacheWritePerCredit;
    marginTargetBps;
    marginFloorBps;
    computedBlendedMarginBps;
    modelPriceIdAtPublish;
    notifyTenants;
    rateChangeNote;
    publishedAt;
    publishedBy;
    createdAt;
    revision;
}
__decorate([
    ApiProperty({ description: 'Tier rate row id.', type: String, format: 'uuid' }),
    IsString(),
    __metadata("design:type", String)
], TierCreditRateDTO.prototype, "id", void 0);
__decorate([
    ApiProperty({ description: 'Tier identity.', enum: TierKeyENUM, example: TierKeyENUM.DEEP }),
    IsEnum(TierKeyENUM),
    __metadata("design:type", String)
], TierCreditRateDTO.prototype, "tierKey", void 0);
__decorate([
    ApiProperty({ description: 'Rate-card version for this tier.', example: '1.0' }),
    IsString(),
    __metadata("design:type", String)
], TierCreditRateDTO.prototype, "version", void 0);
__decorate([
    ApiProperty({ description: 'Lifecycle status: DRAFT | PUBLISHED | RETIRED.', example: 'DRAFT' }),
    IsString(),
    __metadata("design:type", String)
], TierCreditRateDTO.prototype, "status", void 0);
__decorate([
    ApiProperty({ description: 'LLM provider slug.', example: 'anthropic' }),
    IsString(),
    __metadata("design:type", String)
], TierCreditRateDTO.prototype, "provider", void 0);
__decorate([
    ApiProperty({ description: 'Provider model slug this rate is priced against.', example: 'claude-opus-5-6' }),
    IsString(),
    __metadata("design:type", String)
], TierCreditRateDTO.prototype, "modelSlug", void 0);
__decorate([
    ApiProperty({ description: 'Input tokens purchasable by 1 credit.', example: 440 }),
    IsNumber(),
    __metadata("design:type", Number)
], TierCreditRateDTO.prototype, "inPerCredit", void 0);
__decorate([
    ApiProperty({ description: 'Output tokens purchasable by 1 credit.', example: 88 }),
    IsNumber(),
    __metadata("design:type", Number)
], TierCreditRateDTO.prototype, "outPerCredit", void 0);
__decorate([
    ApiProperty({ description: 'Cache-read tokens purchasable by 1 credit.', example: 4400 }),
    IsNumber(),
    __metadata("design:type", Number)
], TierCreditRateDTO.prototype, "cacheReadPerCredit", void 0);
__decorate([
    ApiProperty({ description: 'Cache-write tokens purchasable by 1 credit.', example: 352 }),
    IsNumber(),
    __metadata("design:type", Number)
], TierCreditRateDTO.prototype, "cacheWritePerCredit", void 0);
__decorate([
    ApiProperty({ description: 'Target blended margin, in basis points.', example: 15000 }),
    IsNumber(),
    __metadata("design:type", Number)
], TierCreditRateDTO.prototype, "marginTargetBps", void 0);
__decorate([
    ApiProperty({ description: 'Floor blended margin, in basis points; publish is refused below this.', example: 12000 }),
    IsNumber(),
    __metadata("design:type", Number)
], TierCreditRateDTO.prototype, "marginFloorBps", void 0);
__decorate([
    ApiProperty({ description: 'Blended margin snapshotted at publish time, in basis points; null pre-publish.', example: 14200, nullable: true, type: Number }),
    IsOptional(),
    IsNumber(),
    __metadata("design:type", Object)
], TierCreditRateDTO.prototype, "computedBlendedMarginBps", void 0);
__decorate([
    ApiPropertyOptional({ description: 'model_prices row id snapshotted at publish time (immutable thereafter); null pre-publish.', nullable: true, type: String, format: 'uuid' }),
    IsOptional(),
    IsString(),
    __metadata("design:type", Object)
], TierCreditRateDTO.prototype, "modelPriceIdAtPublish", void 0);
__decorate([
    ApiProperty({ description: 'Whether tenants are notified when this rate goes live.' }),
    IsBoolean(),
    __metadata("design:type", Boolean)
], TierCreditRateDTO.prototype, "notifyTenants", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Free-text note attached to a rate change.', nullable: true, type: String }),
    IsOptional(),
    IsString(),
    __metadata("design:type", Object)
], TierCreditRateDTO.prototype, "rateChangeNote", void 0);
__decorate([
    ApiProperty({ description: 'ISO-8601 publish timestamp; null pre-publish.', nullable: true, type: String, format: 'date-time' }),
    IsOptional(),
    IsString(),
    __metadata("design:type", Object)
], TierCreditRateDTO.prototype, "publishedAt", void 0);
__decorate([
    ApiProperty({ description: 'Identity of the publisher; null pre-publish.', nullable: true, type: String }),
    IsOptional(),
    IsString(),
    __metadata("design:type", Object)
], TierCreditRateDTO.prototype, "publishedBy", void 0);
__decorate([
    ApiProperty({ description: 'ISO-8601 creation timestamp.', type: String, format: 'date-time' }),
    IsString(),
    __metadata("design:type", String)
], TierCreditRateDTO.prototype, "createdAt", void 0);
__decorate([
    ApiPropertyOptional({ description: 'One more with every change. Send it as `expectedRevision` to publish, or to edit, only what was read; absent from an older token-svc.', example: 1, type: Number }),
    IsOptional(),
    IsInt(),
    __metadata("design:type", Number)
], TierCreditRateDTO.prototype, "revision", void 0);
/**
 * Response of POST /admin/credit/tier-rates/:id/publish — the freshly-published
 * rate row plus the margin readout snapshotted at publish (see
 * admin-credit-pricing.controller.ts `publishTierRate`, which returns
 * `{ rate, marginReadout }`).
 */
export class PublishTierRateResponseDTO {
    rate;
    marginReadout;
}
__decorate([
    ApiProperty({ type: () => TierCreditRateDTO }),
    ValidateNested(),
    Type(() => TierCreditRateDTO),
    __metadata("design:type", TierCreditRateDTO)
], PublishTierRateResponseDTO.prototype, "rate", void 0);
__decorate([
    ApiProperty({ type: () => MarginReadoutDTO }),
    ValidateNested(),
    Type(() => MarginReadoutDTO),
    __metadata("design:type", MarginReadoutDTO)
], PublishTierRateResponseDTO.prototype, "marginReadout", void 0);
