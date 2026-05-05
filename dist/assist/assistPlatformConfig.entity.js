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
exports.UpdateAssistPlatformConfigDTO = exports.AssistPlatformConfig = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const typeorm_1 = require("typeorm");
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
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], AssistPlatformConfig.prototype, "assistPlatformConfigId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'enum', enum: assistProvider_enum_1.AssistProviderENUM, nullable: false }),
    __metadata("design:type", String)
], AssistPlatformConfig.prototype, "provider", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: false }),
    __metadata("design:type", String)
], AssistPlatformConfig.prototype, "modelId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], AssistPlatformConfig.prototype, "apiKeyVaultPath", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], AssistPlatformConfig.prototype, "baseUrl", void 0);
__decorate([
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
    (0, swagger_1.ApiPropertyOptional)({ enum: assistProvider_enum_1.AssistProviderENUM }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(assistProvider_enum_1.AssistProviderENUM),
    __metadata("design:type", String)
], UpdateAssistPlatformConfigDTO.prototype, "provider", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Curated model id from /admin/assist-config/models', maxLength: 100 }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(100),
    __metadata("design:type", String)
], UpdateAssistPlatformConfigDTO.prototype, "modelId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Plaintext API key. Sent only when rotating.', minLength: 1, maxLength: 1024 }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(1, 1024),
    __metadata("design:type", String)
], UpdateAssistPlatformConfigDTO.prototype, "apiKey", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Base URL for Ollama. Defaults to http://localhost:11434 at resolve time.', maxLength: 500 }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(500),
    __metadata("design:type", String)
], UpdateAssistPlatformConfigDTO.prototype, "baseUrl", void 0);
