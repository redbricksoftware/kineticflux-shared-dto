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
exports.EvalDryRunRequestDTO = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const eval_provider_enum_1 = require("../shared/enums/eval-provider.enum");
class EvalDryRunRequestDTO {
    provider;
    modelId;
    inputs;
}
exports.EvalDryRunRequestDTO = EvalDryRunRequestDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ enum: eval_provider_enum_1.EvalProviderENUM }),
    (0, class_validator_1.IsEnum)(eval_provider_enum_1.EvalProviderENUM),
    __metadata("design:type", String)
], EvalDryRunRequestDTO.prototype, "provider", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ minLength: 1, maxLength: 200, description: 'Provider-specific model id (e.g. claude-opus-4-7, gpt-5o, gemini-2-pro, llama3.1:70b)' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MinLength)(1),
    (0, class_validator_1.MaxLength)(200),
    __metadata("design:type", String)
], EvalDryRunRequestDTO.prototype, "modelId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        type: 'object',
        additionalProperties: true,
        description: 'Optional override of the test case inputs (lets ops dry-run ad-hoc inputs without re-saving the test case)',
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsObject)(),
    __metadata("design:type", Object)
], EvalDryRunRequestDTO.prototype, "inputs", void 0);
