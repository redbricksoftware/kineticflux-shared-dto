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
exports.PublicModelDTO = exports.PublicModelPriceDTO = exports.PublicLlmDTO = void 0;
const swagger_1 = require("@nestjs/swagger");
class PublicLlmDTO {
    slug;
    displayName;
}
exports.PublicLlmDTO = PublicLlmDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Vendor slug.', example: 'anthropic', type: String }),
    __metadata("design:type", String)
], PublicLlmDTO.prototype, "slug", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Display name.', example: 'Anthropic', type: String }),
    __metadata("design:type", String)
], PublicLlmDTO.prototype, "displayName", void 0);
class PublicModelPriceDTO {
    inputMicroCentsPerToken;
    outputMicroCentsPerToken;
    cacheWriteMicroCentsPerToken;
    cacheReadMicroCentsPerToken;
    currency;
    effectiveFrom;
}
exports.PublicModelPriceDTO = PublicModelPriceDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Integer micro-cents per token.', example: '300', type: String }),
    __metadata("design:type", String)
], PublicModelPriceDTO.prototype, "inputMicroCentsPerToken", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Integer micro-cents per token.', example: '1500', type: String }),
    __metadata("design:type", String)
], PublicModelPriceDTO.prototype, "outputMicroCentsPerToken", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Integer micro-cents per token.', example: '0', type: String }),
    __metadata("design:type", String)
], PublicModelPriceDTO.prototype, "cacheWriteMicroCentsPerToken", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Integer micro-cents per token.', example: '0', type: String }),
    __metadata("design:type", String)
], PublicModelPriceDTO.prototype, "cacheReadMicroCentsPerToken", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'ISO-4217 currency code.', example: 'USD', type: String }),
    __metadata("design:type", String)
], PublicModelPriceDTO.prototype, "currency", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Effective-from datetime.', type: String, format: 'date-time' }),
    __metadata("design:type", String)
], PublicModelPriceDTO.prototype, "effectiveFrom", void 0);
class PublicModelDTO {
    llm;
    slug;
    displayName;
    currentPrice;
}
exports.PublicModelDTO = PublicModelDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Owning LLM slug.', example: 'anthropic', type: String }),
    __metadata("design:type", String)
], PublicModelDTO.prototype, "llm", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Model slug.', example: 'claude-sonnet-4-6', type: String }),
    __metadata("design:type", String)
], PublicModelDTO.prototype, "slug", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Display name.', example: 'Claude Sonnet 4.6', type: String }),
    __metadata("design:type", String)
], PublicModelDTO.prototype, "displayName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Currently active price.', type: () => PublicModelPriceDTO }),
    __metadata("design:type", PublicModelPriceDTO)
], PublicModelDTO.prototype, "currentPrice", void 0);
