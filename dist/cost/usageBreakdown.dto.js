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
import { UsageBreakdownDimensionENUM } from '../shared/enums/usageBreakdownDimension.enum.js';
import { UsageSourceENUM } from '../shared/enums/usageSource.enum.js';
export class UsageBreakdownItemDTO {
    key;
    label;
    /** LLM cents only — flow-compute charges have no cents figure. */
    totalCostCents;
    /** LLM (`usage_events`) row count. Flow-compute rows are counted separately. */
    eventCount;
    unknownCostEventCount;
    totalCreditsMicro;
    llmCreditsMicro;
    /** Always '0' on a VENDOR or MODEL breakdown — see `UsageBreakdownResponseDTO.sources`. */
    flowComputeCreditsMicro;
    flowComputeEventCount;
}
__decorate([
    ApiProperty({ description: 'Dimension key value (e.g. vendor slug, model id, flow run id)' }),
    IsString(),
    __metadata("design:type", String)
], UsageBreakdownItemDTO.prototype, "key", void 0);
__decorate([
    ApiProperty({ description: 'Human-readable label, or null if not resolvable', nullable: true, type: String }),
    IsOptional(),
    IsString(),
    __metadata("design:type", Object)
], UsageBreakdownItemDTO.prototype, "label", void 0);
__decorate([
    ApiProperty({ description: 'Total LLM cost in cents, BIGINT-safe stringified' }),
    IsNumberString({ no_symbols: true }),
    __metadata("design:type", String)
], UsageBreakdownItemDTO.prototype, "totalCostCents", void 0);
__decorate([
    ApiProperty({ description: 'LLM usage event count, BIGINT-safe stringified' }),
    IsNumberString({ no_symbols: true }),
    __metadata("design:type", String)
], UsageBreakdownItemDTO.prototype, "eventCount", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Events whose cost is unknown because their model has no price; the cost here leaves them out. BIGINT-safe stringified.' }),
    IsOptional(),
    IsNumberString({ no_symbols: true }),
    __metadata("design:type", String)
], UsageBreakdownItemDTO.prototype, "unknownCostEventCount", void 0);
__decorate([
    ApiPropertyOptional({ description: 'llmCreditsMicro + flowComputeCreditsMicro, BIGINT-safe stringified micro-credits' }),
    IsOptional(),
    IsNumberString({ no_symbols: true }),
    __metadata("design:type", String)
], UsageBreakdownItemDTO.prototype, "totalCreditsMicro", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Micro-credits charged by LLM calls (usage_events), BIGINT-safe stringified' }),
    IsOptional(),
    IsNumberString({ no_symbols: true }),
    __metadata("design:type", String)
], UsageBreakdownItemDTO.prototype, "llmCreditsMicro", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Micro-credits charged by flow execution time (flow_compute_events), BIGINT-safe stringified' }),
    IsOptional(),
    IsNumberString({ no_symbols: true }),
    __metadata("design:type", String)
], UsageBreakdownItemDTO.prototype, "flowComputeCreditsMicro", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Flow-compute event count for this key, BIGINT-safe stringified' }),
    IsOptional(),
    IsNumberString({ no_symbols: true }),
    __metadata("design:type", String)
], UsageBreakdownItemDTO.prototype, "flowComputeEventCount", void 0);
export class UsageBreakdownResponseDTO {
    items;
    from;
    to;
    by;
    /**
     * Which meters this breakdown covers — dimension-dependent, and the reason a
     * caller must not read a zero here as "spent nothing on flow compute".
     *
     * `FLOW_RUN_ID` unions both meters (a flow run has a first-class
     * `flow_compute_events.flow_run_id`). `VENDOR` and `MODEL` are `[LLM]` only:
     * a flow-compute event has no model, so there is nothing to group it under.
     */
    sources;
}
__decorate([
    ApiProperty({ type: [UsageBreakdownItemDTO] }),
    IsArray(),
    ValidateNested({ each: true }),
    Type(() => UsageBreakdownItemDTO),
    __metadata("design:type", Array)
], UsageBreakdownResponseDTO.prototype, "items", void 0);
__decorate([
    ApiProperty({ description: 'Range start, ISO-8601' }),
    IsString(),
    __metadata("design:type", String)
], UsageBreakdownResponseDTO.prototype, "from", void 0);
__decorate([
    ApiProperty({ description: 'Range end, ISO-8601' }),
    IsString(),
    __metadata("design:type", String)
], UsageBreakdownResponseDTO.prototype, "to", void 0);
__decorate([
    ApiProperty({ enum: UsageBreakdownDimensionENUM, description: 'Dimension the breakdown is grouped by' }),
    IsEnum(UsageBreakdownDimensionENUM),
    __metadata("design:type", String)
], UsageBreakdownResponseDTO.prototype, "by", void 0);
__decorate([
    ApiPropertyOptional({ enum: UsageSourceENUM, isArray: true, description: 'Meters covered by this breakdown; VENDOR/MODEL are LLM-only' }),
    IsOptional(),
    IsArray(),
    IsEnum(UsageSourceENUM, { each: true }),
    __metadata("design:type", Array)
], UsageBreakdownResponseDTO.prototype, "sources", void 0);
