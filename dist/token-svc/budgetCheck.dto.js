var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsBoolean, IsDefined, IsEnum, IsNumberString, IsOptional, IsString, Length, Matches, MaxLength, ValidateNested, } from 'class-validator';
import { TokenBudgetBlockerENUM } from '../shared/enums/tokenBudgetBlocker.enum.js';
const tokenOpts = { description: 'Integer token count (BIGINT-safe string).', type: String, example: '1000' };
export class EstimateDTO {
    inputTokens;
    outputTokens;
    cacheWriteTokens;
    cacheReadTokens;
}
__decorate([
    ApiProperty(tokenOpts),
    IsDefined(),
    IsNumberString({ no_symbols: true }),
    MaxLength(18),
    __metadata("design:type", String)
], EstimateDTO.prototype, "inputTokens", void 0);
__decorate([
    ApiProperty(tokenOpts),
    IsDefined(),
    IsNumberString({ no_symbols: true }),
    MaxLength(18),
    __metadata("design:type", String)
], EstimateDTO.prototype, "outputTokens", void 0);
__decorate([
    ApiPropertyOptional(tokenOpts),
    IsOptional(),
    IsNumberString({ no_symbols: true }),
    MaxLength(18),
    __metadata("design:type", String)
], EstimateDTO.prototype, "cacheWriteTokens", void 0);
__decorate([
    ApiPropertyOptional(tokenOpts),
    IsOptional(),
    IsNumberString({ no_symbols: true }),
    MaxLength(18),
    __metadata("design:type", String)
], EstimateDTO.prototype, "cacheReadTokens", void 0);
export class BudgetCheckDTO {
    // llm / model are only required WHEN an estimate is supplied. A bare
    // POST /budget/check {} is a valid "what's my balance" query — svc uses it
    // to drive the usage widget. Service-layer guard re-validates when estimate
    // is present.
    llm;
    model;
    estimate;
}
__decorate([
    ApiPropertyOptional({ description: 'LLM slug. Required when estimate is provided.', example: 'anthropic', type: String }),
    IsOptional(),
    IsString(),
    __metadata("design:type", String)
], BudgetCheckDTO.prototype, "llm", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Model slug. Required when estimate is provided.', example: 'claude-sonnet-4-6', type: String }),
    IsOptional(),
    IsString(),
    __metadata("design:type", String)
], BudgetCheckDTO.prototype, "model", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Optional estimate to weigh in the verdict.', type: () => EstimateDTO }),
    IsOptional(),
    ValidateNested(),
    Type(() => EstimateDTO),
    __metadata("design:type", EstimateDTO)
], BudgetCheckDTO.prototype, "estimate", void 0);
export class BudgetRemainingDTO {
    day;
    week;
    month;
    year;
}
__decorate([
    ApiPropertyOptional({ description: 'Cents remaining for the daily cap; null if no daily cap.', type: String, nullable: true }),
    __metadata("design:type", Object)
], BudgetRemainingDTO.prototype, "day", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Cents remaining for the weekly cap; null if no weekly cap.', type: String, nullable: true }),
    __metadata("design:type", Object)
], BudgetRemainingDTO.prototype, "week", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Cents remaining for the monthly cap; null if no monthly cap.', type: String, nullable: true }),
    __metadata("design:type", Object)
], BudgetRemainingDTO.prototype, "month", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Cents remaining for the yearly cap; null if no yearly cap.', type: String, nullable: true }),
    __metadata("design:type", Object)
], BudgetRemainingDTO.prototype, "year", void 0);
export class BudgetVerdictDTO {
    configured;
    canProceed;
    warningTriggered;
    blockedBy;
    currency;
    estimatedCostCents;
    remaining;
}
__decorate([
    ApiProperty({ description: 'True when the org has a budget config row; false means no cap enforced.', type: Boolean }),
    IsBoolean(),
    __metadata("design:type", Boolean)
], BudgetVerdictDTO.prototype, "configured", void 0);
__decorate([
    ApiProperty({ description: 'True when the call may proceed under all configured caps.', type: Boolean }),
    IsBoolean(),
    __metadata("design:type", Boolean)
], BudgetVerdictDTO.prototype, "canProceed", void 0);
__decorate([
    ApiProperty({ description: 'True when current spend (plus estimate, if any) crosses any configured warning threshold.', type: Boolean }),
    IsBoolean(),
    __metadata("design:type", Boolean)
], BudgetVerdictDTO.prototype, "warningTriggered", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Period that would be exceeded; null when canProceed is true.', enum: TokenBudgetBlockerENUM, enumName: 'TokenBudgetBlockerENUM', nullable: true }),
    IsOptional(),
    IsEnum(TokenBudgetBlockerENUM),
    __metadata("design:type", Object)
], BudgetVerdictDTO.prototype, "blockedBy", void 0);
__decorate([
    ApiProperty({ description: 'ISO-4217 currency code.', example: 'USD', type: String }),
    IsString(),
    Length(3, 3),
    Matches(/^[A-Z]{3}$/),
    __metadata("design:type", String)
], BudgetVerdictDTO.prototype, "currency", void 0);
__decorate([
    ApiProperty({ description: 'Estimated cents for the supplied estimate; "0" when no estimate was provided.', type: String, example: '12345' }),
    __metadata("design:type", String)
], BudgetVerdictDTO.prototype, "estimatedCostCents", void 0);
__decorate([
    ApiProperty({ description: 'Remaining cents per period.', type: () => BudgetRemainingDTO }),
    __metadata("design:type", BudgetRemainingDTO)
], BudgetVerdictDTO.prototype, "remaining", void 0);
