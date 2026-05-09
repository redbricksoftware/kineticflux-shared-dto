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
exports.ModelRowDTO = exports.CreateModelDTO = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
class CreateModelDTO {
    llmId;
    slug;
    displayName;
}
exports.CreateModelDTO = CreateModelDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Owning LLM id.', type: String, format: 'uuid' }),
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], CreateModelDTO.prototype, "llmId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Model slug (unique within an LLM).', example: 'claude-sonnet-4-6', type: String, minLength: 1, maxLength: 200 }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(1, 200),
    (0, class_validator_1.Matches)(/^[a-z0-9._-]+$/),
    __metadata("design:type", String)
], CreateModelDTO.prototype, "slug", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Display name.', example: 'Claude Sonnet 4.6', type: String, minLength: 1, maxLength: 200 }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(1, 200),
    __metadata("design:type", String)
], CreateModelDTO.prototype, "displayName", void 0);
class ModelRowDTO {
    id;
    llmId;
    slug;
    displayName;
    isActive;
    retiredAt;
}
exports.ModelRowDTO = ModelRowDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Model id.', type: String, format: 'uuid' }),
    __metadata("design:type", String)
], ModelRowDTO.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Owning LLM id.', type: String, format: 'uuid' }),
    __metadata("design:type", String)
], ModelRowDTO.prototype, "llmId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Model slug.', example: 'claude-sonnet-4-6', type: String }),
    __metadata("design:type", String)
], ModelRowDTO.prototype, "slug", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Display name.', example: 'Claude Sonnet 4.6', type: String }),
    __metadata("design:type", String)
], ModelRowDTO.prototype, "displayName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'When false the model is hidden from new pickers.', example: true, type: Boolean }),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], ModelRowDTO.prototype, "isActive", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Retirement timestamp.', type: String, format: 'date-time', nullable: true }),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], ModelRowDTO.prototype, "retiredAt", void 0);
