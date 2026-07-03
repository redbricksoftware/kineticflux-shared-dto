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
import { IsEnum, IsOptional, IsString, IsUrl, Length, MaxLength } from 'class-validator';
import { Column, Entity } from 'typeorm';
import { PrimaryUuidV7Column } from '../shared/decorators/index.js';
import { AssistProviderENUM } from '../shared/enums/assistProvider.enum.js';
import { StandardFields } from '../shared/models/standardField.entity.js';
let AssistPlatformConfig = class AssistPlatformConfig {
    assistPlatformConfigId;
    provider;
    modelId;
    apiKeyVaultPath;
    baseUrl;
    updatedByUserId;
    standardFields;
};
__decorate([
    ApiProperty({
        description: 'Primary key.',
        example: 'aaaaaaaa-1111-2222-3333-444444444444',
        type: String,
        format: 'uuid',
    }),
    PrimaryUuidV7Column(),
    __metadata("design:type", String)
], AssistPlatformConfig.prototype, "assistPlatformConfigId", void 0);
__decorate([
    ApiProperty({
        description: 'LLM provider for the platform-default Assist configuration.',
        enum: AssistProviderENUM,
        enumName: 'AssistProviderENUM',
        example: AssistProviderENUM.ANTHROPIC,
    })
    // DTO-ARCH-007: shared Postgres enum type — see the comment on
    // AssistOrgConfig.provider (assistOrgConfig.entity.ts) for the full
    // rationale. Migration: svc 1780235892000-ConsolidateAssistProviderEnum.
    ,
    Column({ type: 'enum', enum: AssistProviderENUM, enumName: 'assist_provider_enum', nullable: false }),
    __metadata("design:type", String)
], AssistPlatformConfig.prototype, "provider", void 0);
__decorate([
    ApiProperty({
        description: 'Curated provider-specific model id.',
        example: 'claude-opus-4-7',
        type: String,
    }),
    Column({ type: 'text', nullable: false }),
    __metadata("design:type", String)
], AssistPlatformConfig.prototype, "modelId", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Vault path for the platform API key. Never echoed in any response.',
        example: 'vault://platform/assist/anthropic',
        type: String,
        nullable: true,
    }),
    Column({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], AssistPlatformConfig.prototype, "apiKeyVaultPath", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Provider base URL override (used by Ollama). Null falls back to provider default.',
        example: 'http://localhost:11434',
        type: String,
        nullable: true,
    }),
    Column({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], AssistPlatformConfig.prototype, "baseUrl", void 0);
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
], AssistPlatformConfig.prototype, "updatedByUserId", void 0);
__decorate([
    Column(() => StandardFields, { prefix: false }),
    __metadata("design:type", StandardFields)
], AssistPlatformConfig.prototype, "standardFields", void 0);
AssistPlatformConfig = __decorate([
    Entity('assist_platform_configs')
], AssistPlatformConfig);
export { AssistPlatformConfig };
export class UpdateAssistPlatformConfigDTO {
    provider;
    modelId;
    apiKey;
    baseUrl;
}
__decorate([
    ApiPropertyOptional({
        description: 'LLM provider.',
        enum: AssistProviderENUM,
        enumName: 'AssistProviderENUM',
        example: AssistProviderENUM.ANTHROPIC,
    }),
    IsOptional(),
    IsEnum(AssistProviderENUM),
    __metadata("design:type", String)
], UpdateAssistPlatformConfigDTO.prototype, "provider", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Curated model id from /admin/assist-config/models.',
        example: 'claude-opus-4-7',
        type: String,
        maxLength: 100,
    }),
    IsOptional(),
    IsString(),
    MaxLength(100),
    __metadata("design:type", String)
], UpdateAssistPlatformConfigDTO.prototype, "modelId", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Plaintext API key. Sent only when rotating; encrypted at rest in Vault.',
        example: '<api-key-placeholder>',
        type: String,
        minLength: 1,
        maxLength: 1024,
    }),
    IsOptional(),
    IsString(),
    Length(1, 1024),
    __metadata("design:type", String)
], UpdateAssistPlatformConfigDTO.prototype, "apiKey", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Base URL for Ollama. Defaults to http://localhost:11434 at resolve time.',
        example: 'http://localhost:11434',
        type: String,
        maxLength: 500,
    }),
    IsOptional(),
    IsString(),
    MaxLength(500)
    // Mirrors UpdateAssistOrgConfigDTO.baseUrl: shape-level URL validation only.
    // require_tld:false permits bare hosts (Ollama is often self-hosted). The
    // real SSRF defense is the runtime assertPublicUrlAsync(baseUrl) guard in svc.
    ,
    IsUrl({ require_protocol: true, protocols: ['http', 'https'], require_tld: false }),
    __metadata("design:type", String)
], UpdateAssistPlatformConfigDTO.prototype, "baseUrl", void 0);
export class AssistPlatformConfigViewDTO {
    provider;
    modelId;
    hasApiKey;
    updatedAt;
    baseUrl;
}
__decorate([
    ApiPropertyOptional({
        description: 'Resolved provider (null when no platform config row exists yet).',
        enum: AssistProviderENUM,
        enumName: 'AssistProviderENUM',
        example: AssistProviderENUM.ANTHROPIC,
        nullable: true,
    }),
    __metadata("design:type", Object)
], AssistPlatformConfigViewDTO.prototype, "provider", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Resolved model id.',
        example: 'claude-opus-4-7',
        type: String,
        nullable: true,
    }),
    __metadata("design:type", Object)
], AssistPlatformConfigViewDTO.prototype, "modelId", void 0);
__decorate([
    ApiProperty({
        description: 'True when a platform-level API key is configured. The key itself is never returned.',
        example: true,
        type: Boolean,
    }),
    __metadata("design:type", Boolean)
], AssistPlatformConfigViewDTO.prototype, "hasApiKey", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'ISO-8601 timestamp of the last config update.',
        example: '2026-05-09T12:00:00.000Z',
        type: String,
        format: 'date-time',
        nullable: true,
    }),
    __metadata("design:type", Object)
], AssistPlatformConfigViewDTO.prototype, "updatedAt", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Resolved base URL (Ollama).',
        example: 'http://localhost:11434',
        type: String,
        nullable: true,
    }),
    __metadata("design:type", Object)
], AssistPlatformConfigViewDTO.prototype, "baseUrl", void 0);
