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
exports.ModelPriceRowDTO = exports.SetModelPriceDTO = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const microOpts = { description: 'Integer micro-cents per token (BIGINT-safe string).', type: String, example: '1500' };
class SetModelPriceDTO {
    inputMicroCentsPerToken;
    outputMicroCentsPerToken;
    cacheWriteMicroCentsPerToken;
    cacheReadMicroCentsPerToken;
    currency;
}
exports.SetModelPriceDTO = SetModelPriceDTO;
__decorate([
    (0, swagger_1.ApiProperty)(microOpts),
    (0, class_validator_1.IsNumberString)({ no_symbols: true }),
    __metadata("design:type", String)
], SetModelPriceDTO.prototype, "inputMicroCentsPerToken", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(microOpts),
    (0, class_validator_1.IsNumberString)({ no_symbols: true }),
    __metadata("design:type", String)
], SetModelPriceDTO.prototype, "outputMicroCentsPerToken", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(microOpts),
    (0, class_validator_1.IsNumberString)({ no_symbols: true }),
    __metadata("design:type", String)
], SetModelPriceDTO.prototype, "cacheWriteMicroCentsPerToken", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(microOpts),
    (0, class_validator_1.IsNumberString)({ no_symbols: true }),
    __metadata("design:type", String)
], SetModelPriceDTO.prototype, "cacheReadMicroCentsPerToken", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'ISO-4217 currency code; defaults to USD.', example: 'USD', type: String }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.Length)(3, 3),
    (0, class_validator_1.Matches)(/^[A-Z]{3}$/),
    __metadata("design:type", String)
], SetModelPriceDTO.prototype, "currency", void 0);
class ModelPriceRowDTO {
    id;
    modelId;
    inputMicroCentsPerToken;
    outputMicroCentsPerToken;
    cacheWriteMicroCentsPerToken;
    cacheReadMicroCentsPerToken;
    currency;
    effectiveFrom;
    effectiveTo;
}
exports.ModelPriceRowDTO = ModelPriceRowDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Price row id.', type: String, format: 'uuid' }),
    __metadata("design:type", String)
], ModelPriceRowDTO.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Owning model id.', type: String, format: 'uuid' }),
    __metadata("design:type", String)
], ModelPriceRowDTO.prototype, "modelId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(microOpts),
    __metadata("design:type", String)
], ModelPriceRowDTO.prototype, "inputMicroCentsPerToken", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(microOpts),
    __metadata("design:type", String)
], ModelPriceRowDTO.prototype, "outputMicroCentsPerToken", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(microOpts),
    __metadata("design:type", String)
], ModelPriceRowDTO.prototype, "cacheWriteMicroCentsPerToken", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(microOpts),
    __metadata("design:type", String)
], ModelPriceRowDTO.prototype, "cacheReadMicroCentsPerToken", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'ISO-4217 currency code.', example: 'USD', type: String }),
    __metadata("design:type", String)
], ModelPriceRowDTO.prototype, "currency", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Effective-from datetime.', type: String, format: 'date-time' }),
    __metadata("design:type", String)
], ModelPriceRowDTO.prototype, "effectiveFrom", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Effective-to datetime; null = current.', type: String, format: 'date-time', nullable: true }),
    __metadata("design:type", Object)
], ModelPriceRowDTO.prototype, "effectiveTo", void 0);
