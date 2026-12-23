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
import { IsArray, IsEnum, IsNumberString, IsOptional, IsString, ValidateNested } from 'class-validator';
import { UsageSourceENUM } from '../shared/enums/usageSource.enum.js';
export class DailyUsageRollupDTO {
    date;
    /**
     * LLM cents only — `flow_compute_events` carries no cents figure at all.
     * Retained through the credit transition; the credit fields below are the
     * ones that cover both meters.
     */
    totalCostCents;
    /** LLM (`usage_events`) row count. Flow-compute rows are counted separately. */
    eventCount;
    unknownCostEventCount;
    totalCreditsMicro;
    llmCreditsMicro;
    flowComputeCreditsMicro;
    flowComputeEventCount;
}
__decorate([
    ApiProperty({ description: 'Date in YYYY-MM-DD format' }),
    IsString(),
    __metadata("design:type", String)
], DailyUsageRollupDTO.prototype, "date", void 0);
__decorate([
    ApiProperty({ description: 'Total LLM cost in cents, BIGINT-safe stringified' }),
    IsNumberString({ no_symbols: true }),
    __metadata("design:type", String)
], DailyUsageRollupDTO.prototype, "totalCostCents", void 0);
__decorate([
    ApiProperty({ description: 'LLM usage event count, BIGINT-safe stringified' }),
    IsNumberString({ no_symbols: true }),
    __metadata("design:type", String)
], DailyUsageRollupDTO.prototype, "eventCount", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Events whose cost is unknown because their model has no price; the cost here leaves them out. BIGINT-safe stringified.' }),
    IsOptional(),
    IsNumberString({ no_symbols: true }),
    __metadata("design:type", String)
], DailyUsageRollupDTO.prototype, "unknownCostEventCount", void 0);
__decorate([
    ApiPropertyOptional({ description: 'llmCreditsMicro + flowComputeCreditsMicro, BIGINT-safe stringified micro-credits' }),
    IsOptional(),
    IsNumberString({ no_symbols: true }),
    __metadata("design:type", String)
], DailyUsageRollupDTO.prototype, "totalCreditsMicro", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Micro-credits charged by LLM calls (usage_events), BIGINT-safe stringified' }),
    IsOptional(),
    IsNumberString({ no_symbols: true }),
    __metadata("design:type", String)
], DailyUsageRollupDTO.prototype, "llmCreditsMicro", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Micro-credits charged by flow execution time (flow_compute_events), BIGINT-safe stringified' }),
    IsOptional(),
    IsNumberString({ no_symbols: true }),
    __metadata("design:type", String)
], DailyUsageRollupDTO.prototype, "flowComputeCreditsMicro", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Flow-compute event count for the day, BIGINT-safe stringified' }),
    IsOptional(),
    IsNumberString({ no_symbols: true }),
    __metadata("design:type", String)
], DailyUsageRollupDTO.prototype, "flowComputeEventCount", void 0);
export class DailyUsageRollupResponseDTO {
    items;
    from;
    to;
    /**
     * Which meters this series covers. The daily series unions both, so a day
     * carrying only flow-compute charges still yields a row — before the union it
     * was invisible, which is what made a flow-compute-only org read as "$0.00".
     */
    sources;
}
__decorate([
    ApiProperty({ type: [DailyUsageRollupDTO] }),
    IsArray(),
    ValidateNested({ each: true }),
    Type(() => DailyUsageRollupDTO),
    __metadata("design:type", Array)
], DailyUsageRollupResponseDTO.prototype, "items", void 0);
__decorate([
    ApiProperty({ description: 'Range start, ISO-8601' }),
    IsString(),
    __metadata("design:type", String)
], DailyUsageRollupResponseDTO.prototype, "from", void 0);
__decorate([
    ApiProperty({ description: 'Range end, ISO-8601' }),
    IsString(),
    __metadata("design:type", String)
], DailyUsageRollupResponseDTO.prototype, "to", void 0);
__decorate([
    ApiPropertyOptional({ enum: UsageSourceENUM, isArray: true, description: 'Meters covered by this series' }),
    IsOptional(),
    IsArray(),
    IsEnum(UsageSourceENUM, { each: true }),
    __metadata("design:type", Array)
], DailyUsageRollupResponseDTO.prototype, "sources", void 0);
