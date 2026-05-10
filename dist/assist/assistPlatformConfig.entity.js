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
exports.AssistPlatformConfigViewDTO = exports.UpdateAssistPlatformConfigDTO = exports.AssistPlatformConfig = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const typeorm_1 = require("typeorm");
const decorators_1 = require("../shared/decorators");
const assistProvider_enum_1 = require("../shared/enums/assistProvider.enum");
const standardField_entity_1 = require("../shared/models/standardField.entity");
let AssistPlatformConfig = class AssistPlatformConfig {
    assistPlatformConfigId;
    provider;
    modelId;
    apiKeyVaultPath;
    baseUrl;
    updatedByUserId;
    standardFields;
};
exports.AssistPlatformConfig = AssistPlatformConfig;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Primary key.',
        example: 'aaaaaaaa-1111-2222-3333-444444444444',
        type: String,
        format: 'uuid',
    }),
    (0, decorators_1.PrimaryUuidV7Column)(),
    __metadata("design:type", String)
], AssistPlatformConfig.prototype, "assistPlatformConfigId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'LLM provider for the platform-default Assist configuration.',
        enum: assistProvider_enum_1.AssistProviderENUM,
        enumName: 'AssistProviderENUM',
        example: assistProvider_enum_1.AssistProviderENUM.ANTHROPIC,
    }),
    (0, typeorm_1.Column)({ type: 'enum', enum: assistProvider_enum_1.AssistProviderENUM, nullable: false }),
    __metadata("design:type", String)
], AssistPlatformConfig.prototype, "provider", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Curated provider-specific model id.',
        example: 'claude-opus-4-7',
        type: String,
    }),
    (0, typeorm_1.Column)({ type: 'text', nullable: false }),
    __metadata("design:type", String)
], AssistPlatformConfig.prototype, "modelId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Vault path for the platform API key. Never echoed in any response.',
        example: 'vault://platform/assist/anthropic',
        type: String,
        nullable: true,
    }),
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], AssistPlatformConfig.prototype, "apiKeyVaultPath", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Provider base URL override (used by Ollama). Null falls back to provider default.',
        example: 'http://localhost:11434',
        type: String,
        nullable: true,
    }),
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], AssistPlatformConfig.prototype, "baseUrl", void 0);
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
], AssistPlatformConfig.prototype, "updatedByUserId", void 0);
__decorate([
    (0, typeorm_1.Column)(() => standardField_entity_1.StandardFields, { prefix: false }),
    __metadata("design:type", standardField_entity_1.StandardFields)
], AssistPlatformConfig.prototype, "standardFields", void 0);
exports.AssistPlatformConfig = AssistPlatformConfig = __decorate([
    (0, typeorm_1.Entity)('assist_platform_configs')
], AssistPlatformConfig);
class UpdateAssistPlatformConfigDTO {
    provider;
    modelId;
    apiKey;
    baseUrl;
}
exports.UpdateAssistPlatformConfigDTO = UpdateAssistPlatformConfigDTO;
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'LLM provider.',
        enum: assistProvider_enum_1.AssistProviderENUM,
        enumName: 'AssistProviderENUM',
        example: assistProvider_enum_1.AssistProviderENUM.ANTHROPIC,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(assistProvider_enum_1.AssistProviderENUM),
    __metadata("design:type", String)
], UpdateAssistPlatformConfigDTO.prototype, "provider", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Curated model id from /admin/assist-config/models.',
        example: 'claude-opus-4-7',
        type: String,
        maxLength: 100,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(100),
    __metadata("design:type", String)
], UpdateAssistPlatformConfigDTO.prototype, "modelId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Plaintext API key. Sent only when rotating; encrypted at rest in Vault.',
        example: '<api-key-placeholder>',
        type: String,
        minLength: 1,
        maxLength: 1024,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(1, 1024),
    __metadata("design:type", String)
], UpdateAssistPlatformConfigDTO.prototype, "apiKey", void 0);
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
    __metadata("design:type", String)
], UpdateAssistPlatformConfigDTO.prototype, "baseUrl", void 0);
class AssistPlatformConfigViewDTO {
    provider;
    modelId;
    hasApiKey;
    updatedAt;
    baseUrl;
}
exports.AssistPlatformConfigViewDTO = AssistPlatformConfigViewDTO;
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Resolved provider (null when no platform config row exists yet).',
        enum: assistProvider_enum_1.AssistProviderENUM,
        enumName: 'AssistProviderENUM',
        example: assistProvider_enum_1.AssistProviderENUM.ANTHROPIC,
        nullable: true,
    }),
    __metadata("design:type", Object)
], AssistPlatformConfigViewDTO.prototype, "provider", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Resolved model id.',
        example: 'claude-opus-4-7',
        type: String,
        nullable: true,
    }),
    __metadata("design:type", Object)
], AssistPlatformConfigViewDTO.prototype, "modelId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'True when a platform-level API key is configured. The key itself is never returned.',
        example: true,
        type: Boolean,
    }),
    __metadata("design:type", Boolean)
], AssistPlatformConfigViewDTO.prototype, "hasApiKey", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'ISO-8601 timestamp of the last config update.',
        example: '2026-05-09T12:00:00.000Z',
        type: String,
        format: 'date-time',
        nullable: true,
    }),
    __metadata("design:type", Object)
], AssistPlatformConfigViewDTO.prototype, "updatedAt", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Resolved base URL (Ollama).',
        example: 'http://localhost:11434',
        type: String,
        nullable: true,
    }),
    __metadata("design:type", Object)
], AssistPlatformConfigViewDTO.prototype, "baseUrl", void 0);
