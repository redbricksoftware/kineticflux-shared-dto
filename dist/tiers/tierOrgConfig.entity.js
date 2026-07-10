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
import { IsArray, IsBoolean, IsOptional, IsString, MaxLength } from 'class-validator';
import { Column, Entity, JoinColumn, OneToOne, PrimaryColumn } from 'typeorm';
import { Organization } from '../auth/organization.entity.js';
import { StandardFields } from '../shared/models/standardField.entity.js';
/** Per-org tier-routing policy: which providers are eligible + whether the resolved model is disclosed to org users. Mirrors `AssistOrgConfig`'s 1:1-with-Organization shape. */
let TierOrgConfig = class TierOrgConfig {
    organizationId;
    organization;
    providerAllowlist;
    modelDisclosure;
    updatedByUserId;
    standardFields;
};
__decorate([
    ApiProperty({
        description: 'Organization that owns this tier-policy row (1:1 with Organization).',
        example: 'a0a0a0a0-1111-2222-3333-444444444444',
        type: String,
        format: 'uuid',
    }),
    PrimaryColumn({ type: 'uuid' }),
    __metadata("design:type", String)
], TierOrgConfig.prototype, "organizationId", void 0);
__decorate([
    OneToOne(() => Organization, { nullable: false, onDelete: 'CASCADE' }),
    JoinColumn({ name: 'organizationId', referencedColumnName: 'organizationId' }),
    __metadata("design:type", Object)
], TierOrgConfig.prototype, "organization", void 0);
__decorate([
    ApiProperty({
        description: 'token-svc provider slugs this org has enabled for tier routing. Empty array = all providers eligible.',
        example: ['anthropic', 'openai'],
        type: [String],
    }),
    Column({ name: 'provider_allowlist', type: 'text', array: true, default: '{}' }),
    __metadata("design:type", Array)
], TierOrgConfig.prototype, "providerAllowlist", void 0);
__decorate([
    ApiProperty({
        description: 'When true, org users see the resolved model/provider for a tier instead of only the tier name.',
        example: false,
        type: Boolean,
    }),
    Column({ name: 'model_disclosure', type: 'boolean', default: false }),
    __metadata("design:type", Boolean)
], TierOrgConfig.prototype, "modelDisclosure", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'User who last updated this config.',
        example: 'c1c1c1c1-2222-3333-4444-555555555555',
        type: String,
        format: 'uuid',
        nullable: true,
    }),
    Column({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], TierOrgConfig.prototype, "updatedByUserId", void 0);
__decorate([
    Column(() => StandardFields, { prefix: false }),
    __metadata("design:type", StandardFields)
], TierOrgConfig.prototype, "standardFields", void 0);
TierOrgConfig = __decorate([
    Entity('tier_org_configs')
], TierOrgConfig);
export { TierOrgConfig };
export class UpdateTierOrgConfigDTO {
    providerAllowlist;
    modelDisclosure;
}
__decorate([
    ApiPropertyOptional({
        description: 'Replacement provider allowlist. Empty array means all providers are eligible.',
        example: ['anthropic', 'openai'],
        type: [String],
    }),
    IsOptional(),
    IsArray(),
    IsString({ each: true }),
    MaxLength(64, { each: true }),
    __metadata("design:type", Array)
], UpdateTierOrgConfigDTO.prototype, "providerAllowlist", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Whether org users see the resolved model/provider for a tier.',
        example: true,
        type: Boolean,
    }),
    IsOptional(),
    IsBoolean(),
    __metadata("design:type", Boolean)
], UpdateTierOrgConfigDTO.prototype, "modelDisclosure", void 0);
export class TierOrgConfigViewDTO {
    providerAllowlist;
    modelDisclosure;
    updatedAt;
}
__decorate([
    ApiProperty({
        description: 'Provider slugs currently enabled for this org. Empty = all providers eligible.',
        example: ['anthropic', 'openai'],
        type: [String],
    }),
    __metadata("design:type", Array)
], TierOrgConfigViewDTO.prototype, "providerAllowlist", void 0);
__decorate([
    ApiProperty({
        description: 'Whether org users see the resolved model/provider for a tier.',
        example: false,
        type: Boolean,
    }),
    __metadata("design:type", Boolean)
], TierOrgConfigViewDTO.prototype, "modelDisclosure", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'ISO-8601 timestamp of the last config update.',
        example: '2026-05-09T12:00:00.000Z',
        type: String,
        format: 'date-time',
        nullable: true,
    }),
    __metadata("design:type", Object)
], TierOrgConfigViewDTO.prototype, "updatedAt", void 0);
