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
exports.TopFlowsResponseDTO = exports.TopFlowItemDTO = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
class TopFlowItemDTO {
    flowId;
    flowName;
    totalCostCents;
    runCount;
}
exports.TopFlowItemDTO = TopFlowItemDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Flow UUID' }),
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], TopFlowItemDTO.prototype, "flowId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Flow name, or null if flow has been deleted', nullable: true, type: String }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", Object)
], TopFlowItemDTO.prototype, "flowName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Total cost in cents, BIGINT-safe stringified' }),
    (0, class_validator_1.IsNumberString)({ no_symbols: true }),
    __metadata("design:type", String)
], TopFlowItemDTO.prototype, "totalCostCents", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Total run count, BIGINT-safe stringified' }),
    (0, class_validator_1.IsNumberString)({ no_symbols: true }),
    __metadata("design:type", String)
], TopFlowItemDTO.prototype, "runCount", void 0);
class TopFlowsResponseDTO {
    items;
    from;
    to;
    limit;
}
exports.TopFlowsResponseDTO = TopFlowsResponseDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ type: [TopFlowItemDTO] }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => TopFlowItemDTO),
    __metadata("design:type", Array)
], TopFlowsResponseDTO.prototype, "items", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Range start, ISO-8601' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], TopFlowsResponseDTO.prototype, "from", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Range end, ISO-8601' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], TopFlowsResponseDTO.prototype, "to", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Maximum number of top flows returned', minimum: 1 }),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    __metadata("design:type", Number)
], TopFlowsResponseDTO.prototype, "limit", void 0);
