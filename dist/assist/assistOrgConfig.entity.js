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
exports.UpdateAssistOrgConfigDTO = exports.AssistOrgConfig = void 0;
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
    (0, typeorm_1.PrimaryColumn)({ type: 'uuid' }),
    __metadata("design:type", String)
], AssistOrgConfig.prototype, "organizationId", void 0);
__decorate([
    (0, typeorm_1.OneToOne)(() => organization_entity_1.Organization, { nullable: false, onDelete: 'CASCADE' }),
    (0, typeorm_1.JoinColumn)({ name: 'organizationId', referencedColumnName: 'organizationId' }),
    __metadata("design:type", Object)
], AssistOrgConfig.prototype, "organization", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'enum', enum: assistProvider_enum_1.AssistProviderENUM, nullable: false }),
    __metadata("design:type", String)
], AssistOrgConfig.prototype, "provider", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: false }),
    __metadata("design:type", String)
], AssistOrgConfig.prototype, "modelId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], AssistOrgConfig.prototype, "apiKeySecretRefId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], AssistOrgConfig.prototype, "baseUrl", void 0);
__decorate([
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
    (0, swagger_1.ApiPropertyOptional)({ enum: assistMode_enum_1.AssistModeENUM, description: 'Mode transition; validated server-side per the transition matrix' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(assistMode_enum_1.AssistModeENUM),
    __metadata("design:type", String)
], UpdateAssistOrgConfigDTO.prototype, "mode", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ enum: assistProvider_enum_1.AssistProviderENUM, description: 'Honored only when target mode is ORG_KEY' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(assistProvider_enum_1.AssistProviderENUM),
    __metadata("design:type", String)
], UpdateAssistOrgConfigDTO.prototype, "provider", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Curated model id; honored only when target mode is ORG_KEY', maxLength: 100 }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(100),
    __metadata("design:type", String)
], UpdateAssistOrgConfigDTO.prototype, "modelId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Plaintext API key. Honored only when target mode is ORG_KEY.', minLength: 1, maxLength: 1024 }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(1, 1024),
    __metadata("design:type", String)
], UpdateAssistOrgConfigDTO.prototype, "apiKey", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Base URL for Ollama. Defaults to http://localhost:11434 at resolve time.', maxLength: 500 }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(500),
    __metadata("design:type", String)
], UpdateAssistOrgConfigDTO.prototype, "baseUrl", void 0);
