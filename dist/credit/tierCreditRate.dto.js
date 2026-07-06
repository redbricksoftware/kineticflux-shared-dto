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
import { IsBoolean, IsNumber, IsOptional, IsString } from 'class-validator';
/**
 * Admin tier-rate authoring/publish response — mirrors token-svc's
 * `TierCreditRate` entity (create-draft / publish surfaces). `tierKey` and
 * `status` are plain strings on the wire (TierKeyENUM / the token-svc-local
 * TierCreditRateStatusENUM respectively) rather than shared enum types,
 * since the status enum is not shared-dto-owned.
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
    notifyTenants;
    rateChangeNote;
    publishedAt;
    publishedBy;
    createdAt;
}
__decorate([
    ApiProperty({ description: 'Tier rate row id.', type: String, format: 'uuid' }),
    IsString(),
    __metadata("design:type", String)
], TierCreditRateDTO.prototype, "id", void 0);
__decorate([
    ApiProperty({ description: 'Tier identity (TierKeyENUM value).', example: 'DEEP' }),
    IsString(),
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
    ApiProperty({ description: 'Provider model slug this rate is priced against.', example: 'claude-opus-4-8' }),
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
