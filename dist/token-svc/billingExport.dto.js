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
exports.BillingExportRunRowDTO = exports.BillingExportPayloadDTO = exports.BillingExportPeriodDTO = exports.BillingExportBreakdownRowDTO = exports.TriggerBillingExportDTO = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const tokenBillingExportStatus_enum_1 = require("../shared/enums/tokenBillingExportStatus.enum");
const tokenOpts = { description: 'Integer token count (BIGINT-safe string).', type: String };
const moneyOpts = { description: 'Integer cents (BIGINT-safe string).', type: String };
class TriggerBillingExportDTO {
    period;
}
exports.TriggerBillingExportDTO = TriggerBillingExportDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Calendar month to export, formatted YYYY-MM.', example: '2026-04', type: String }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(7, 7),
    (0, class_validator_1.Matches)(/^\d{4}-(0[1-9]|1[0-2])$/),
    __metadata("design:type", String)
], TriggerBillingExportDTO.prototype, "period", void 0);
class BillingExportBreakdownRowDTO {
    llm;
    model;
    inputTokens;
    outputTokens;
    cacheWriteTokens;
    cacheReadTokens;
    costCents;
}
exports.BillingExportBreakdownRowDTO = BillingExportBreakdownRowDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'LLM slug.', type: String, example: 'anthropic' }),
    __metadata("design:type", String)
], BillingExportBreakdownRowDTO.prototype, "llm", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Model slug.', type: String, example: 'claude-sonnet-4-6' }),
    __metadata("design:type", String)
], BillingExportBreakdownRowDTO.prototype, "model", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(tokenOpts),
    __metadata("design:type", String)
], BillingExportBreakdownRowDTO.prototype, "inputTokens", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(tokenOpts),
    __metadata("design:type", String)
], BillingExportBreakdownRowDTO.prototype, "outputTokens", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(tokenOpts),
    __metadata("design:type", String)
], BillingExportBreakdownRowDTO.prototype, "cacheWriteTokens", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(tokenOpts),
    __metadata("design:type", String)
], BillingExportBreakdownRowDTO.prototype, "cacheReadTokens", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(moneyOpts),
    __metadata("design:type", String)
], BillingExportBreakdownRowDTO.prototype, "costCents", void 0);
class BillingExportPeriodDTO {
    start;
    end;
}
exports.BillingExportPeriodDTO = BillingExportPeriodDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Period start (inclusive UTC).', type: String, format: 'date-time' }),
    __metadata("design:type", String)
], BillingExportPeriodDTO.prototype, "start", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Period end (exclusive UTC).', type: String, format: 'date-time' }),
    __metadata("design:type", String)
], BillingExportPeriodDTO.prototype, "end", void 0);
class BillingExportPayloadDTO {
    orgId;
    currency;
    period;
    totalCostCents;
    eventCount;
    breakdownByModel;
    lineItemsUrl;
}
exports.BillingExportPayloadDTO = BillingExportPayloadDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Owning org id.', type: String, format: 'uuid' }),
    __metadata("design:type", String)
], BillingExportPayloadDTO.prototype, "orgId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'ISO-4217 currency code.', type: String, example: 'USD' }),
    __metadata("design:type", String)
], BillingExportPayloadDTO.prototype, "currency", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Period covered by this export.', type: () => BillingExportPeriodDTO }),
    __metadata("design:type", BillingExportPeriodDTO)
], BillingExportPayloadDTO.prototype, "period", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(moneyOpts),
    __metadata("design:type", String)
], BillingExportPayloadDTO.prototype, "totalCostCents", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Total event count in the period.', type: Number }),
    __metadata("design:type", Number)
], BillingExportPayloadDTO.prototype, "eventCount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Cost breakdown by model.', type: () => [BillingExportBreakdownRowDTO] }),
    __metadata("design:type", Array)
], BillingExportPayloadDTO.prototype, "breakdownByModel", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Presigned URL for the line-item CSV.', type: String }),
    __metadata("design:type", String)
], BillingExportPayloadDTO.prototype, "lineItemsUrl", void 0);
class BillingExportRunRowDTO {
    id;
    orgId;
    periodStart;
    periodEnd;
    totalCostCents;
    currency;
    eventCount;
    status;
    attempts;
    lastError;
    deliveredAt;
    payloadHash;
    createdAt;
}
exports.BillingExportRunRowDTO = BillingExportRunRowDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Run id.', type: String, format: 'uuid' }),
    __metadata("design:type", String)
], BillingExportRunRowDTO.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Owning org id.', type: String, format: 'uuid' }),
    __metadata("design:type", String)
], BillingExportRunRowDTO.prototype, "orgId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Period start (inclusive UTC).', type: String, format: 'date-time' }),
    __metadata("design:type", String)
], BillingExportRunRowDTO.prototype, "periodStart", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Period end (exclusive UTC).', type: String, format: 'date-time' }),
    __metadata("design:type", String)
], BillingExportRunRowDTO.prototype, "periodEnd", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(moneyOpts),
    __metadata("design:type", String)
], BillingExportRunRowDTO.prototype, "totalCostCents", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'ISO-4217 currency code.', type: String, example: 'USD' }),
    __metadata("design:type", String)
], BillingExportRunRowDTO.prototype, "currency", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Total event count.', type: Number }),
    __metadata("design:type", Number)
], BillingExportRunRowDTO.prototype, "eventCount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Delivery status.', enum: tokenBillingExportStatus_enum_1.TokenBillingExportStatusENUM, enumName: 'TokenBillingExportStatusENUM' }),
    __metadata("design:type", String)
], BillingExportRunRowDTO.prototype, "status", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Delivery attempts.', type: Number }),
    __metadata("design:type", Number)
], BillingExportRunRowDTO.prototype, "attempts", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Last delivery error.', type: String, nullable: true }),
    __metadata("design:type", Object)
], BillingExportRunRowDTO.prototype, "lastError", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Delivered-at ISO datetime.', type: String, format: 'date-time', nullable: true }),
    __metadata("design:type", Object)
], BillingExportRunRowDTO.prototype, "deliveredAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'sha256 of canonicalized payload.', type: String }),
    __metadata("design:type", String)
], BillingExportRunRowDTO.prototype, "payloadHash", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Run created-at ISO datetime.', type: String, format: 'date-time' }),
    __metadata("design:type", String)
], BillingExportRunRowDTO.prototype, "createdAt", void 0);
