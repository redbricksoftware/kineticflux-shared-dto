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
import { IsArray, IsEnum, IsInt, IsNumberString, IsOptional, IsString, IsUUID, Min, ValidateNested } from 'class-validator';
import { UsageSourceENUM } from '../shared/enums/usageSource.enum.js';
export class TopFlowItemDTO {
    flowId;
    flowName;
    /** LLM cents only — flow-compute charges have no cents figure. */
    totalCostCents;
    /**
     * Distinct flow runs contributing to this row. Counts a run once even when it
     * charged both meters, so it stays a run count rather than an event count.
     */
    runCount;
    unknownCostEventCount;
    totalCreditsMicro;
    llmCreditsMicro;
    flowComputeCreditsMicro;
}
__decorate([
    ApiProperty({ description: 'Flow UUID' }),
    IsUUID(),
    __metadata("design:type", String)
], TopFlowItemDTO.prototype, "flowId", void 0);
__decorate([
    ApiProperty({ description: 'Flow name, or null if flow has been deleted', nullable: true, type: String }),
    IsOptional(),
    IsString(),
    __metadata("design:type", Object)
], TopFlowItemDTO.prototype, "flowName", void 0);
__decorate([
    ApiProperty({ description: 'Total LLM cost in cents, BIGINT-safe stringified' }),
    IsNumberString({ no_symbols: true }),
    __metadata("design:type", String)
], TopFlowItemDTO.prototype, "totalCostCents", void 0);
__decorate([
    ApiProperty({ description: 'Total run count, BIGINT-safe stringified' }),
    IsNumberString({ no_symbols: true }),
    __metadata("design:type", String)
], TopFlowItemDTO.prototype, "runCount", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Events whose cost is unknown because their model has no price; the cost here leaves them out. BIGINT-safe stringified.' }),
    IsOptional(),
    IsNumberString({ no_symbols: true }),
    __metadata("design:type", String)
], TopFlowItemDTO.prototype, "unknownCostEventCount", void 0);
__decorate([
    ApiPropertyOptional({ description: 'llmCreditsMicro + flowComputeCreditsMicro, BIGINT-safe stringified micro-credits' }),
    IsOptional(),
    IsNumberString({ no_symbols: true }),
    __metadata("design:type", String)
], TopFlowItemDTO.prototype, "totalCreditsMicro", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Micro-credits charged by LLM calls (usage_events), BIGINT-safe stringified' }),
    IsOptional(),
    IsNumberString({ no_symbols: true }),
    __metadata("design:type", String)
], TopFlowItemDTO.prototype, "llmCreditsMicro", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Micro-credits charged by flow execution time (flow_compute_events), BIGINT-safe stringified' }),
    IsOptional(),
    IsNumberString({ no_symbols: true }),
    __metadata("design:type", String)
], TopFlowItemDTO.prototype, "flowComputeCreditsMicro", void 0);
export class TopFlowsResponseDTO {
    items;
    from;
    to;
    limit;
    /**
     * Which meters the underlying flow-run aggregation covered. Both, since a
     * flow run is the one dimension `flow_compute_events` can be grouped by.
     */
    sources;
}
__decorate([
    ApiProperty({ type: [TopFlowItemDTO] }),
    IsArray(),
    ValidateNested({ each: true }),
    Type(() => TopFlowItemDTO),
    __metadata("design:type", Array)
], TopFlowsResponseDTO.prototype, "items", void 0);
__decorate([
    ApiProperty({ description: 'Range start, ISO-8601' }),
    IsString(),
    __metadata("design:type", String)
], TopFlowsResponseDTO.prototype, "from", void 0);
__decorate([
    ApiProperty({ description: 'Range end, ISO-8601' }),
    IsString(),
    __metadata("design:type", String)
], TopFlowsResponseDTO.prototype, "to", void 0);
__decorate([
    ApiProperty({ description: 'Maximum number of top flows returned', minimum: 1 }),
    IsInt(),
    Min(1),
    __metadata("design:type", Number)
], TopFlowsResponseDTO.prototype, "limit", void 0);
__decorate([
    ApiPropertyOptional({ enum: UsageSourceENUM, isArray: true, description: 'Meters covered by this ranking' }),
    IsOptional(),
    IsArray(),
    IsEnum(UsageSourceENUM, { each: true }),
    __metadata("design:type", Array)
], TopFlowsResponseDTO.prototype, "sources", void 0);
