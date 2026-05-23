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
exports.DailyUsageRollupResponseDTO = exports.DailyUsageRollupDTO = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
class DailyUsageRollupDTO {
    date;
    totalCostCents;
    eventCount;
}
exports.DailyUsageRollupDTO = DailyUsageRollupDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Date in YYYY-MM-DD format' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], DailyUsageRollupDTO.prototype, "date", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Total cost in cents, BIGINT-safe stringified' }),
    (0, class_validator_1.IsNumberString)({ no_symbols: true }),
    __metadata("design:type", String)
], DailyUsageRollupDTO.prototype, "totalCostCents", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Total event count, BIGINT-safe stringified' }),
    (0, class_validator_1.IsNumberString)({ no_symbols: true }),
    __metadata("design:type", String)
], DailyUsageRollupDTO.prototype, "eventCount", void 0);
class DailyUsageRollupResponseDTO {
    items;
    from;
    to;
}
exports.DailyUsageRollupResponseDTO = DailyUsageRollupResponseDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ type: [DailyUsageRollupDTO] }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => DailyUsageRollupDTO),
    __metadata("design:type", Array)
], DailyUsageRollupResponseDTO.prototype, "items", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Range start, ISO-8601' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], DailyUsageRollupResponseDTO.prototype, "from", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Range end, ISO-8601' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], DailyUsageRollupResponseDTO.prototype, "to", void 0);
