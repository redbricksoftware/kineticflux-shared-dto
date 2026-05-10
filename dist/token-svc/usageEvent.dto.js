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
exports.UsageEventRowDTO = exports.UsageEventResponseDTO = exports.UsageBalancesDTO = exports.PostUsageDTO = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const tokenOpts = { description: 'Integer token count (BIGINT-safe string).', type: String, example: '1000' };
const moneyOpts = { description: 'Integer cents (BIGINT-safe string).', type: String, example: '12345' };
class PostUsageDTO {
    name;
    description;
    occurredAt;
    llm;
    model;
    inputTokens;
    outputTokens;
    cacheWriteTokens;
    cacheReadTokens;
    idempotencyKey;
    metadata;
}
exports.PostUsageDTO = PostUsageDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Caller-supplied event label (e.g. agent name).', type: String, maxLength: 200, example: 'agent-run' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(200),
    __metadata("design:type", String)
], PostUsageDTO.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Free-text description.', type: String, maxLength: 2000 }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(2000),
    __metadata("design:type", String)
], PostUsageDTO.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Client-supplied event time (ISO 8601).', type: String, format: 'date-time', example: '2026-05-09T00:00:00.000Z' }),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], PostUsageDTO.prototype, "occurredAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'LLM vendor slug.', type: String, example: 'anthropic' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(64),
    __metadata("design:type", String)
], PostUsageDTO.prototype, "llm", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Model slug (unique within the LLM).', type: String, example: 'claude-sonnet-4-6' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(64),
    __metadata("design:type", String)
], PostUsageDTO.prototype, "model", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(tokenOpts),
    (0, class_validator_1.IsNumberString)({ no_symbols: true }),
    __metadata("design:type", String)
], PostUsageDTO.prototype, "inputTokens", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(tokenOpts),
    (0, class_validator_1.IsNumberString)({ no_symbols: true }),
    __metadata("design:type", String)
], PostUsageDTO.prototype, "outputTokens", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(tokenOpts),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumberString)({ no_symbols: true }),
    __metadata("design:type", String)
], PostUsageDTO.prototype, "cacheWriteTokens", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(tokenOpts),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumberString)({ no_symbols: true }),
    __metadata("design:type", String)
], PostUsageDTO.prototype, "cacheReadTokens", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Caller-supplied idempotency key.', type: String, maxLength: 200 }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(200),
    __metadata("design:type", String)
], PostUsageDTO.prototype, "idempotencyKey", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Free-form metadata; persisted verbatim.', type: 'object', additionalProperties: true }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsObject)(),
    __metadata("design:type", Object)
], PostUsageDTO.prototype, "metadata", void 0);
class UsageBalancesDTO {
    day;
    week;
    month;
    year;
}
exports.UsageBalancesDTO = UsageBalancesDTO;
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Cents accrued in the current UTC day.', type: String, nullable: true }),
    __metadata("design:type", Object)
], UsageBalancesDTO.prototype, "day", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Cents accrued in the current ISO week.', type: String, nullable: true }),
    __metadata("design:type", Object)
], UsageBalancesDTO.prototype, "week", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Cents accrued in the current calendar month.', type: String, nullable: true }),
    __metadata("design:type", Object)
], UsageBalancesDTO.prototype, "month", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Cents accrued in the current calendar year.', type: String }),
    __metadata("design:type", String)
], UsageBalancesDTO.prototype, "year", void 0);
class UsageEventResponseDTO {
    id;
    costCents;
    costUsd;
    currency;
    balances;
}
exports.UsageEventResponseDTO = UsageEventResponseDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Event id.', type: String, format: 'uuid' }),
    __metadata("design:type", String)
], UsageEventResponseDTO.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Computed cost in integer cents.', type: String, example: '12345' }),
    __metadata("design:type", String)
], UsageEventResponseDTO.prototype, "costCents", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Computed cost as a display string in the response currency.', type: String, example: '123.45' }),
    __metadata("design:type", String)
], UsageEventResponseDTO.prototype, "costUsd", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'ISO-4217 currency code for cost values.', type: String, example: 'USD' }),
    __metadata("design:type", String)
], UsageEventResponseDTO.prototype, "currency", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Refreshed balances after this event.', type: () => UsageBalancesDTO }),
    __metadata("design:type", UsageBalancesDTO)
], UsageEventResponseDTO.prototype, "balances", void 0);
class UsageEventRowDTO {
    id;
    orgId;
    occurredAt;
    name;
    description;
    modelId;
    modelPriceId;
    llm;
    model;
    inputTokens;
    outputTokens;
    cacheWriteTokens;
    cacheReadTokens;
    costCents;
    currency;
    idempotencyKey;
    metadata;
    createdAt;
}
exports.UsageEventRowDTO = UsageEventRowDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Event id.', type: String, format: 'uuid' }),
    __metadata("design:type", String)
], UsageEventRowDTO.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Owning org id.', type: String, format: 'uuid' }),
    __metadata("design:type", String)
], UsageEventRowDTO.prototype, "orgId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Client-supplied event time.', type: String, format: 'date-time' }),
    __metadata("design:type", String)
], UsageEventRowDTO.prototype, "occurredAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Event label.', type: String }),
    __metadata("design:type", String)
], UsageEventRowDTO.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Free-text description.', type: String, nullable: true }),
    __metadata("design:type", Object)
], UsageEventRowDTO.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Resolved model id.', type: String, format: 'uuid' }),
    __metadata("design:type", String)
], UsageEventRowDTO.prototype, "modelId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Frozen price-row id used to compute cost.', type: String, format: 'uuid' }),
    __metadata("design:type", String)
], UsageEventRowDTO.prototype, "modelPriceId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'LLM slug copied for display.', type: String, example: 'anthropic' }),
    __metadata("design:type", String)
], UsageEventRowDTO.prototype, "llm", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Model slug copied for display.', type: String, example: 'claude-sonnet-4-6' }),
    __metadata("design:type", String)
], UsageEventRowDTO.prototype, "model", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(tokenOpts),
    __metadata("design:type", String)
], UsageEventRowDTO.prototype, "inputTokens", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(tokenOpts),
    __metadata("design:type", String)
], UsageEventRowDTO.prototype, "outputTokens", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(tokenOpts),
    __metadata("design:type", String)
], UsageEventRowDTO.prototype, "cacheWriteTokens", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(tokenOpts),
    __metadata("design:type", String)
], UsageEventRowDTO.prototype, "cacheReadTokens", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(moneyOpts),
    __metadata("design:type", String)
], UsageEventRowDTO.prototype, "costCents", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'ISO-4217 currency code.', example: 'USD', type: String }),
    __metadata("design:type", String)
], UsageEventRowDTO.prototype, "currency", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Idempotency key, if supplied.', type: String, nullable: true }),
    __metadata("design:type", Object)
], UsageEventRowDTO.prototype, "idempotencyKey", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Free-form metadata.', type: 'object', additionalProperties: true, nullable: true }),
    __metadata("design:type", Object)
], UsageEventRowDTO.prototype, "metadata", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Inserted-at ISO datetime.', type: String, format: 'date-time' }),
    __metadata("design:type", String)
], UsageEventRowDTO.prototype, "createdAt", void 0);
