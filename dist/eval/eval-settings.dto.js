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
exports.EVAL_SETTINGS_SINGLETON_ID = exports.UpdateEvalSettingsDTO = exports.EvalSettingsDTO = void 0;
exports.apiKeyForProvider = apiKeyForProvider;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const enums_1 = require("../shared/enums");
/**
 * Platform-wide eval-svc configuration. Singleton — one row in
 * `eval_settings`. PLATFORM_ADMIN-only via the /admin/eval-svc/* proxy.
 *
 * API keys are NEVER returned in this DTO (only the `hasXKey` booleans).
 * Use UpdateEvalSettingsDTO to set/clear them.
 */
class EvalSettingsDTO {
    judgeModelProvider;
    judgeModelId;
    ollamaBaseUrl;
    hasAnthropicKey;
    hasOpenaiKey;
    hasGeminiKey;
    updatedAt;
}
exports.EvalSettingsDTO = EvalSettingsDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ enum: enums_1.EvalProviderENUM }),
    __metadata("design:type", String)
], EvalSettingsDTO.prototype, "judgeModelProvider", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], EvalSettingsDTO.prototype, "judgeModelId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ nullable: true, description: 'Ollama base URL when provider=OLLAMA' }),
    __metadata("design:type", Object)
], EvalSettingsDTO.prototype, "ollamaBaseUrl", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'true if an Anthropic API key is stored (value never returned)' }),
    __metadata("design:type", Boolean)
], EvalSettingsDTO.prototype, "hasAnthropicKey", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Boolean)
], EvalSettingsDTO.prototype, "hasOpenaiKey", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Boolean)
], EvalSettingsDTO.prototype, "hasGeminiKey", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], EvalSettingsDTO.prototype, "updatedAt", void 0);
/**
 * Partial update — only fields included in the request body are applied.
 * For API keys: `null` clears the stored value, a string sets it,
 * field absence is a no-op.
 */
class UpdateEvalSettingsDTO {
    judgeModelProvider;
    judgeModelId;
    ollamaBaseUrl;
    anthropicApiKey;
    openaiApiKey;
    geminiApiKey;
}
exports.UpdateEvalSettingsDTO = UpdateEvalSettingsDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ enum: enums_1.EvalProviderENUM, required: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(enums_1.EvalProviderENUM),
    __metadata("design:type", String)
], UpdateEvalSettingsDTO.prototype, "judgeModelProvider", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(200),
    __metadata("design:type", String)
], UpdateEvalSettingsDTO.prototype, "judgeModelId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, nullable: true }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(500),
    __metadata("design:type", Object)
], UpdateEvalSettingsDTO.prototype, "ollamaBaseUrl", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, nullable: true, description: 'null clears the key; a string sets it' }),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], UpdateEvalSettingsDTO.prototype, "anthropicApiKey", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, nullable: true }),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], UpdateEvalSettingsDTO.prototype, "openaiApiKey", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false, nullable: true }),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], UpdateEvalSettingsDTO.prototype, "geminiApiKey", void 0);
// Used by both eval-svc (entity PrimaryColumn default) and the seeder to
// resolve the singleton row id.
exports.EVAL_SETTINGS_SINGLETON_ID = '00000000-0000-0000-0000-000000000001';
// Convenience for picking the right field from EvalSettingsResolved.
function apiKeyForProvider(settings, provider) {
    switch (provider) {
        case enums_1.EvalProviderENUM.ANTHROPIC:
            return settings.anthropicApiKey;
        case enums_1.EvalProviderENUM.OPENAI:
            return settings.openaiApiKey;
        case enums_1.EvalProviderENUM.GEMINI:
            return settings.geminiApiKey;
        case enums_1.EvalProviderENUM.OLLAMA:
            return null;
    }
}
