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
exports.UsageBreakdownResponseDTO = exports.UsageBreakdownItemDTO = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const usageBreakdownDimension_enum_1 = require("../shared/enums/usageBreakdownDimension.enum");
class UsageBreakdownItemDTO {
    key;
    label;
    totalCostCents;
    eventCount;
}
exports.UsageBreakdownItemDTO = UsageBreakdownItemDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Dimension key value (e.g. vendor slug, model id, flow run id)' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UsageBreakdownItemDTO.prototype, "key", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Human-readable label, or null if not resolvable', nullable: true, type: String }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", Object)
], UsageBreakdownItemDTO.prototype, "label", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Total cost in cents, BIGINT-safe stringified' }),
    (0, class_validator_1.IsNumberString)({ no_symbols: true }),
    __metadata("design:type", String)
], UsageBreakdownItemDTO.prototype, "totalCostCents", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Total event count, BIGINT-safe stringified' }),
    (0, class_validator_1.IsNumberString)({ no_symbols: true }),
    __metadata("design:type", String)
], UsageBreakdownItemDTO.prototype, "eventCount", void 0);
class UsageBreakdownResponseDTO {
    items;
    from;
    to;
    by;
}
exports.UsageBreakdownResponseDTO = UsageBreakdownResponseDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ type: [UsageBreakdownItemDTO] }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => UsageBreakdownItemDTO),
    __metadata("design:type", Array)
], UsageBreakdownResponseDTO.prototype, "items", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Range start, ISO-8601' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UsageBreakdownResponseDTO.prototype, "from", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Range end, ISO-8601' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UsageBreakdownResponseDTO.prototype, "to", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: usageBreakdownDimension_enum_1.UsageBreakdownDimensionENUM, description: 'Dimension the breakdown is grouped by' }),
    (0, class_validator_1.IsEnum)(usageBreakdownDimension_enum_1.UsageBreakdownDimensionENUM),
    __metadata("design:type", String)
], UsageBreakdownResponseDTO.prototype, "by", void 0);
