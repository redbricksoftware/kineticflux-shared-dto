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
import { IsArray, IsNumberString, IsString, ValidateNested } from 'class-validator';
export class DailyUsageRollupDTO {
    date;
    totalCostCents;
    eventCount;
}
__decorate([
    ApiProperty({ description: 'Date in YYYY-MM-DD format' }),
    IsString(),
    __metadata("design:type", String)
], DailyUsageRollupDTO.prototype, "date", void 0);
__decorate([
    ApiProperty({ description: 'Total cost in cents, BIGINT-safe stringified' }),
    IsNumberString({ no_symbols: true }),
    __metadata("design:type", String)
], DailyUsageRollupDTO.prototype, "totalCostCents", void 0);
__decorate([
    ApiProperty({ description: 'Total event count, BIGINT-safe stringified' }),
    IsNumberString({ no_symbols: true }),
    __metadata("design:type", String)
], DailyUsageRollupDTO.prototype, "eventCount", void 0);
export class DailyUsageRollupResponseDTO {
    items;
    from;
    to;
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
