var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsArray, IsEnum, IsNumberString, IsOptional, IsString, ValidateNested } from 'class-validator';
import { UsageBreakdownDimensionENUM } from '../shared/enums/usageBreakdownDimension.enum.js';
export class UsageBreakdownItemDTO {
    key;
    label;
    totalCostCents;
    eventCount;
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
    ApiProperty({ description: 'Total cost in cents, BIGINT-safe stringified' }),
    IsNumberString({ no_symbols: true }),
    __metadata("design:type", String)
], UsageBreakdownItemDTO.prototype, "totalCostCents", void 0);
__decorate([
    ApiProperty({ description: 'Total event count, BIGINT-safe stringified' }),
    IsNumberString({ no_symbols: true }),
    __metadata("design:type", String)
], UsageBreakdownItemDTO.prototype, "eventCount", void 0);
export class UsageBreakdownResponseDTO {
    items;
    from;
    to;
    by;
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
