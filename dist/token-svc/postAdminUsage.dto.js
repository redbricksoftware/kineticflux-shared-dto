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
import { IsUUID, IsOptional, IsEnum, IsString, IsBoolean, MaxLength } from 'class-validator';
import { PostUsageDTO } from './usageEvent.dto.js';
import { ProviderSourceENUM } from '../shared/enums/providerSource.enum.js';
import { TierKeyENUM } from '../shared/enums/tierKey.enum.js';
/**
 * Admin-scoped usage POST. Used by internal services that authenticate as
 * admin and pass the target org as a body parameter.
 *
 * See: meta/docs/superpowers/specs/2026-05-21-agent-runtime-cache-tokens-and-post-run-cost-design.md §6.9
 */
export class PostAdminUsageDTO extends PostUsageDTO {
    orgId;
    providerSource;
    tierKey;
    tierVersion;
    assistant;
}
__decorate([
    ApiProperty({
        description: 'Target organization id; required because admin auth has no implicit org.',
        type: String,
        format: 'uuid',
    }),
    IsUUID(),
    __metadata("design:type", String)
], PostAdminUsageDTO.prototype, "orgId", void 0);
__decorate([
    ApiPropertyOptional({
        enum: ProviderSourceENUM,
        description: 'Billing source: KF_TIER (charge Flux Credits at the given tier), BYO (client key — waived, cost still recorded), ' +
            'PLATFORM (platform-funded — cost recorded at actual price AND credits consumed), or PLATFORM_COST_CENTER ' +
            '(platform-funded and absorbed — cost recorded at actual price, NO credits consumed). Admin-only.',
    }),
    IsOptional(),
    IsEnum(ProviderSourceENUM),
    __metadata("design:type", String)
], PostAdminUsageDTO.prototype, "providerSource", void 0);
__decorate([
    ApiPropertyOptional({
        enum: TierKeyENUM,
        description: 'Capability tier to charge (with tierVersion) when providerSource=KF_TIER.',
    }),
    IsOptional(),
    IsEnum(TierKeyENUM),
    __metadata("design:type", String)
], PostAdminUsageDTO.prototype, "tierKey", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Published tier-rate version, e.g. "1.0".', type: String, maxLength: 16 }),
    IsOptional(),
    IsString(),
    MaxLength(16),
    __metadata("design:type", String)
], PostAdminUsageDTO.prototype, "tierVersion", void 0);
__decorate([
    ApiPropertyOptional({ description: 'True when this usage is the bundled Assistant (credits waived, cost still recorded).', type: Boolean }),
    IsOptional(),
    IsBoolean(),
    __metadata("design:type", Boolean)
], PostAdminUsageDTO.prototype, "assistant", void 0);
