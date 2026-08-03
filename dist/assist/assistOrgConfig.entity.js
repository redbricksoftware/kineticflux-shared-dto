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
import { IsBoolean, IsEnum, IsInt, IsOptional, IsString, IsUrl, Length, Max, MaxLength, Min, ValidateIf } from 'class-validator';
import { Column, Entity, JoinColumn, OneToOne, PrimaryColumn } from 'typeorm';
import { Organization } from '../auth/organization.entity.js';
import { AssistModeENUM } from '../shared/enums/assistMode.enum.js';
import { AssistProviderENUM } from '../shared/enums/assistProvider.enum.js';
import { StandardFields } from '../shared/models/standardField.entity.js';
let AssistOrgConfig = class AssistOrgConfig {
    organizationId;
    organization;
    provider;
    modelId;
    apiKeySecretRefId;
    baseUrl;
    autonomyMaxSelfDrivenRuns;
    autonomyMaxLoopWallClockMs;
    updatedByUserId;
    standardFields;
};
__decorate([
    ApiProperty({
        description: 'Organization that owns this Assist config row (1:1 with Organization).',
        example: 'a0a0a0a0-1111-2222-3333-444444444444',
        type: String,
        format: 'uuid',
    }),
    PrimaryColumn({ type: 'uuid' }),
    __metadata("design:type", String)
], AssistOrgConfig.prototype, "organizationId", void 0);
__decorate([
    OneToOne(() => Organization, { nullable: false, onDelete: 'CASCADE' }),
    JoinColumn({ name: 'organizationId', referencedColumnName: 'organizationId' }),
    __metadata("design:type", Object)
], AssistOrgConfig.prototype, "organization", void 0);
__decorate([
    ApiProperty({
        description: 'LLM provider for this org-scoped Assist configuration.',
        enum: AssistProviderENUM,
        enumName: 'AssistProviderENUM',
        example: AssistProviderENUM.ANTHROPIC,
    })
    // DTO-ARCH-007: shared Postgres enum type across assist_org_configs,
    // assist_platform_configs, and assist_user_configs (svc-local entity) — same
    // TS enum, same fix class as the M3 comment on Organization.assistMode below.
    // Without an explicit enumName TypeORM mints a THIRD per-table type, so
    // extending AssistProviderENUM would need 3 separate ALTER TYPE statements
    // in lockstep. Migration: svc 1780235892000-ConsolidateAssistProviderEnum.
    ,
    Column({ type: 'enum', enum: AssistProviderENUM, enumName: 'assist_provider_enum', nullable: false }),
    __metadata("design:type", String)
], AssistOrgConfig.prototype, "provider", void 0);
__decorate([
    ApiProperty({
        description: 'Curated provider-specific model id.',
        example: 'claude-opus-4-7',
        type: String,
    }),
    Column({ type: 'text', nullable: false }),
    __metadata("design:type", String)
], AssistOrgConfig.prototype, "modelId", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'SecretRef id pointing at the encrypted API key in Vault. Null when mode=PLATFORM_KEY.',
        example: 'b1b1b1b1-2222-3333-4444-555555555555',
        type: String,
        format: 'uuid',
        nullable: true,
    }),
    Column({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], AssistOrgConfig.prototype, "apiKeySecretRefId", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Provider base URL override (used by Ollama). Null falls back to provider default.',
        example: 'http://localhost:11434',
        type: String,
        nullable: true,
    }),
    Column({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], AssistOrgConfig.prototype, "baseUrl", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Per-org override for the max self-driven test runs in an autonomous fix loop (1..10). Null = platform default (3).',
        example: 5,
        type: Number,
        nullable: true,
    }),
    Column({ type: 'int', nullable: true }),
    __metadata("design:type", Object)
], AssistOrgConfig.prototype, "autonomyMaxSelfDrivenRuns", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Per-org override for the max wall-clock (ms) of an autonomous fix loop (30000..300000). Null = platform default (120000).',
        example: 180000,
        type: Number,
        nullable: true,
    }),
    Column({ type: 'int', nullable: true }),
    __metadata("design:type", Object)
], AssistOrgConfig.prototype, "autonomyMaxLoopWallClockMs", void 0);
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
], AssistOrgConfig.prototype, "updatedByUserId", void 0);
__decorate([
    Column(() => StandardFields, { prefix: false }),
    __metadata("design:type", StandardFields)
], AssistOrgConfig.prototype, "standardFields", void 0);
AssistOrgConfig = __decorate([
    Entity('assist_org_configs')
], AssistOrgConfig);
export { AssistOrgConfig };
export class UpdateAssistOrgConfigDTO {
    /**
     * Requested mode transition. The value is not interpreted by the DTO itself —
     * the svc service layer owns the transition-matrix validation and side-effects
     * (e.g. key provisioning, scope changes). Invalid transitions are rejected at
     * the service layer, not here.
     */
    mode;
    provider;
    modelId;
    apiKey;
    baseUrl;
    autonomyMaxSelfDrivenRuns;
    autonomyMaxLoopWallClockMs;
    /**
     * SVC-SEC-094 — persisted on `Organization`, not on this row (see
     * `Organization.assistDisallowUserByoKey` for why). Patched through the same
     * org-config route because that is the surface an org admin already uses to
     * govern Assist, and it is the sibling policy to `mode`.
     */
    disallowUserByoKey;
}
__decorate([
    ApiPropertyOptional({
        description: 'Mode transition; validated server-side per the transition matrix.',
        enum: AssistModeENUM,
        enumName: 'AssistModeENUM',
        example: AssistModeENUM.ORG_KEY,
    }),
    IsOptional(),
    IsEnum(AssistModeENUM),
    __metadata("design:type", String)
], UpdateAssistOrgConfigDTO.prototype, "mode", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Honored only when target mode is ORG_KEY.',
        enum: AssistProviderENUM,
        enumName: 'AssistProviderENUM',
        example: AssistProviderENUM.ANTHROPIC,
    }),
    IsOptional(),
    IsEnum(AssistProviderENUM),
    __metadata("design:type", String)
], UpdateAssistOrgConfigDTO.prototype, "provider", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Curated model id; honored only when target mode is ORG_KEY.',
        example: 'claude-opus-4-7',
        type: String,
        maxLength: 100,
    }),
    IsOptional(),
    IsString(),
    MaxLength(100),
    __metadata("design:type", String)
], UpdateAssistOrgConfigDTO.prototype, "modelId", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Plaintext API key. Honored only when target mode is ORG_KEY. Encrypted at rest.',
        example: '<api-key-placeholder>',
        type: String,
        minLength: 1,
        maxLength: 1024,
    }),
    IsOptional(),
    IsString(),
    Length(1, 1024),
    __metadata("design:type", String)
], UpdateAssistOrgConfigDTO.prototype, "apiKey", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Base URL for Ollama. Defaults to http://localhost:11434 at resolve time.',
        example: 'http://localhost:11434',
        type: String,
        maxLength: 500,
    }),
    IsOptional(),
    IsString(),
    MaxLength(500),
    IsUrl({ require_protocol: true, protocols: ['http', 'https'], require_tld: false }),
    __metadata("design:type", String)
], UpdateAssistOrgConfigDTO.prototype, "baseUrl", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Max self-driven test runs in an autonomous fix loop (1..10). Omit to leave unchanged; send null to clear back to platform default.',
        example: 5,
        type: Number,
        minimum: 1,
        maximum: 10,
        nullable: true,
    }),
    IsOptional(),
    ValidateIf((_, v) => v !== null),
    IsInt(),
    Min(1),
    Max(10),
    __metadata("design:type", Object)
], UpdateAssistOrgConfigDTO.prototype, "autonomyMaxSelfDrivenRuns", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Max wall-clock (ms) of an autonomous fix loop (30000..300000). Omit to leave unchanged; send null to clear back to platform default.',
        example: 180000,
        type: Number,
        minimum: 30000,
        maximum: 300000,
        nullable: true,
    }),
    IsOptional(),
    ValidateIf((_, v) => v !== null),
    IsInt(),
    Min(30000),
    Max(300000),
    __metadata("design:type", Object)
], UpdateAssistOrgConfigDTO.prototype, "autonomyMaxLoopWallClockMs", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'When true, personal (user-level) BYO Assist keys are ignored for this org; Assist always resolves against the org/platform key.',
        example: true,
        type: Boolean,
    }),
    IsOptional(),
    IsBoolean(),
    __metadata("design:type", Boolean)
], UpdateAssistOrgConfigDTO.prototype, "disallowUserByoKey", void 0);
export class AssistOrgConfigViewDTO {
    mode;
    provider;
    modelId;
    hasApiKey;
    updatedAt;
    baseUrl;
    autonomyMaxSelfDrivenRuns;
    autonomyMaxLoopWallClockMs;
    /** SVC-SEC-094 — read back from `Organization.assistDisallowUserByoKey`. */
    disallowUserByoKey;
}
__decorate([
    ApiProperty({
        description: 'Effective Assist mode for this organization.',
        enum: AssistModeENUM,
        enumName: 'AssistModeENUM',
        example: AssistModeENUM.PLATFORM_KEY,
    }),
    __metadata("design:type", String)
], AssistOrgConfigViewDTO.prototype, "mode", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Resolved provider (null when mode=DISABLED or no row exists).',
        enum: AssistProviderENUM,
        enumName: 'AssistProviderENUM',
        example: AssistProviderENUM.ANTHROPIC,
        nullable: true,
    }),
    __metadata("design:type", Object)
], AssistOrgConfigViewDTO.prototype, "provider", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Resolved curated model id (null when mode=DISABLED).',
        example: 'claude-opus-4-7',
        type: String,
        nullable: true,
    }),
    __metadata("design:type", Object)
], AssistOrgConfigViewDTO.prototype, "modelId", void 0);
__decorate([
    ApiProperty({
        description: 'True when an org-level API key is configured. The key itself is never returned.',
        example: false,
        type: Boolean,
    }),
    __metadata("design:type", Boolean)
], AssistOrgConfigViewDTO.prototype, "hasApiKey", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'ISO-8601 timestamp of the last config update.',
        example: '2026-05-09T12:00:00.000Z',
        type: String,
        format: 'date-time',
        nullable: true,
    }),
    __metadata("design:type", Object)
], AssistOrgConfigViewDTO.prototype, "updatedAt", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Resolved base URL (Ollama). Null when not applicable.',
        example: 'http://localhost:11434',
        type: String,
        nullable: true,
    }),
    __metadata("design:type", Object)
], AssistOrgConfigViewDTO.prototype, "baseUrl", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Per-org autonomous-fix max test runs (null = platform default).',
        example: 5,
        type: Number,
        nullable: true,
    }),
    __metadata("design:type", Object)
], AssistOrgConfigViewDTO.prototype, "autonomyMaxSelfDrivenRuns", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Per-org autonomous-fix max loop wall-clock ms (null = platform default).',
        example: 180000,
        type: Number,
        nullable: true,
    }),
    __metadata("design:type", Object)
], AssistOrgConfigViewDTO.prototype, "autonomyMaxLoopWallClockMs", void 0);
__decorate([
    ApiProperty({
        description: 'When true, personal (user-level) BYO Assist keys are ignored for this org.',
        example: false,
        type: Boolean,
    }),
    __metadata("design:type", Boolean)
], AssistOrgConfigViewDTO.prototype, "disallowUserByoKey", void 0);
