"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AssistOrgConfigViewDTO = exports.UpdateAssistOrgConfigDTO = exports.AssistOrgConfig = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const typeorm_1 = require("typeorm");
const organization_entity_1 = require("../auth/organization.entity");
const assistMode_enum_1 = require("../shared/enums/assistMode.enum");
const assistProvider_enum_1 = require("../shared/enums/assistProvider.enum");
const standardField_entity_1 = require("../shared/models/standardField.entity");
let AssistOrgConfig = class AssistOrgConfig {
    organizationId;
    organization;
    provider;
    modelId;
    apiKeySecretRefId;
    baseUrl;
    updatedByUserId;
    standardFields;
};
exports.AssistOrgConfig = AssistOrgConfig;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Organization that owns this Assist config row (1:1 with Organization).',
        example: 'a0a0a0a0-1111-2222-3333-444444444444',
        type: String,
        format: 'uuid',
    }),
    (0, typeorm_1.PrimaryColumn)({ type: 'uuid' }),
    __metadata("design:type", String)
], AssistOrgConfig.prototype, "organizationId", void 0);
__decorate([
    (0, typeorm_1.OneToOne)(() => organization_entity_1.Organization, { nullable: false, onDelete: 'CASCADE' }),
    (0, typeorm_1.JoinColumn)({ name: 'organizationId', referencedColumnName: 'organizationId' }),
    __metadata("design:type", Object)
], AssistOrgConfig.prototype, "organization", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'LLM provider for this org-scoped Assist configuration.',
        enum: assistProvider_enum_1.AssistProviderENUM,
        enumName: 'AssistProviderENUM',
        example: assistProvider_enum_1.AssistProviderENUM.ANTHROPIC,
    }),
    (0, typeorm_1.Column)({ type: 'enum', enum: assistProvider_enum_1.AssistProviderENUM, nullable: false }),
    __metadata("design:type", String)
], AssistOrgConfig.prototype, "provider", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Curated provider-specific model id.',
        example: 'claude-opus-4-7',
        type: String,
    }),
    (0, typeorm_1.Column)({ type: 'text', nullable: false }),
    __metadata("design:type", String)
], AssistOrgConfig.prototype, "modelId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'SecretRef id pointing at the encrypted API key in Vault. Null when mode=PLATFORM_KEY.',
        example: 'b1b1b1b1-2222-3333-4444-555555555555',
        type: String,
        format: 'uuid',
        nullable: true,
    }),
    (0, typeorm_1.Column)({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], AssistOrgConfig.prototype, "apiKeySecretRefId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Provider base URL override (used by Ollama). Null falls back to provider default.',
        example: 'http://localhost:11434',
        type: String,
        nullable: true,
    }),
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], AssistOrgConfig.prototype, "baseUrl", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'User who last updated this config.',
        example: 'c1c1c1c1-2222-3333-4444-555555555555',
        type: String,
        format: 'uuid',
        nullable: true,
    }),
    (0, typeorm_1.Column)({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], AssistOrgConfig.prototype, "updatedByUserId", void 0);
__decorate([
    (0, typeorm_1.Column)(() => standardField_entity_1.StandardFields, { prefix: false }),
    __metadata("design:type", standardField_entity_1.StandardFields)
], AssistOrgConfig.prototype, "standardFields", void 0);
exports.AssistOrgConfig = AssistOrgConfig = __decorate([
    (0, typeorm_1.Entity)('assist_org_configs')
], AssistOrgConfig);
class UpdateAssistOrgConfigDTO {
    mode;
    provider;
    modelId;
    apiKey;
    baseUrl;
}
exports.UpdateAssistOrgConfigDTO = UpdateAssistOrgConfigDTO;
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Mode transition; validated server-side per the transition matrix.',
        enum: assistMode_enum_1.AssistModeENUM,
        enumName: 'AssistModeENUM',
        example: assistMode_enum_1.AssistModeENUM.ORG_KEY,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(assistMode_enum_1.AssistModeENUM),
    __metadata("design:type", String)
], UpdateAssistOrgConfigDTO.prototype, "mode", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Honored only when target mode is ORG_KEY.',
        enum: assistProvider_enum_1.AssistProviderENUM,
        enumName: 'AssistProviderENUM',
        example: assistProvider_enum_1.AssistProviderENUM.ANTHROPIC,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(assistProvider_enum_1.AssistProviderENUM),
    __metadata("design:type", String)
], UpdateAssistOrgConfigDTO.prototype, "provider", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Curated model id; honored only when target mode is ORG_KEY.',
        example: 'claude-opus-4-7',
        type: String,
        maxLength: 100,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(100),
    __metadata("design:type", String)
], UpdateAssistOrgConfigDTO.prototype, "modelId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Plaintext API key. Honored only when target mode is ORG_KEY. Encrypted at rest.',
        example: '<api-key-placeholder>',
        type: String,
        minLength: 1,
        maxLength: 1024,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(1, 1024),
    __metadata("design:type", String)
], UpdateAssistOrgConfigDTO.prototype, "apiKey", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Base URL for Ollama. Defaults to http://localhost:11434 at resolve time.',
        example: 'http://localhost:11434',
        type: String,
        maxLength: 500,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(500),
    (0, class_validator_1.IsUrl)({ require_protocol: true, protocols: ['http', 'https'], require_tld: false }),
    __metadata("design:type", String)
], UpdateAssistOrgConfigDTO.prototype, "baseUrl", void 0);
class AssistOrgConfigViewDTO {
    mode;
    provider;
    modelId;
    hasApiKey;
    updatedAt;
    baseUrl;
}
exports.AssistOrgConfigViewDTO = AssistOrgConfigViewDTO;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Effective Assist mode for this organization.',
        enum: assistMode_enum_1.AssistModeENUM,
        enumName: 'AssistModeENUM',
        example: assistMode_enum_1.AssistModeENUM.PLATFORM_KEY,
    }),
    __metadata("design:type", String)
], AssistOrgConfigViewDTO.prototype, "mode", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Resolved provider (null when mode=DISABLED or no row exists).',
        enum: assistProvider_enum_1.AssistProviderENUM,
        enumName: 'AssistProviderENUM',
        example: assistProvider_enum_1.AssistProviderENUM.ANTHROPIC,
        nullable: true,
    }),
    __metadata("design:type", Object)
], AssistOrgConfigViewDTO.prototype, "provider", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Resolved curated model id (null when mode=DISABLED).',
        example: 'claude-opus-4-7',
        type: String,
        nullable: true,
    }),
    __metadata("design:type", Object)
], AssistOrgConfigViewDTO.prototype, "modelId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'True when an org-level API key is configured. The key itself is never returned.',
        example: false,
        type: Boolean,
    }),
    __metadata("design:type", Boolean)
], AssistOrgConfigViewDTO.prototype, "hasApiKey", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'ISO-8601 timestamp of the last config update.',
        example: '2026-05-09T12:00:00.000Z',
        type: String,
        format: 'date-time',
        nullable: true,
    }),
    __metadata("design:type", Object)
], AssistOrgConfigViewDTO.prototype, "updatedAt", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Resolved base URL (Ollama). Null when not applicable.',
        example: 'http://localhost:11434',
        type: String,
        nullable: true,
    }),
    __metadata("design:type", Object)
], AssistOrgConfigViewDTO.prototype, "baseUrl", void 0);
