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
import { IsBoolean, IsNumber, ValidateNested } from 'class-validator';
/** Per-token-type cost, in micro-cents, of buying exactly 1 credit at the current rate + peg. */
export class CostPerCreditMicroCentsDTO {
    input;
    output;
    cacheRead;
    cacheWrite;
}
__decorate([
    ApiProperty({ description: 'Micro-cents of provider cost per credit of input tokens.', example: 2250 }),
    IsNumber(),
    __metadata("design:type", Number)
], CostPerCreditMicroCentsDTO.prototype, "input", void 0);
__decorate([
    ApiProperty({ description: 'Micro-cents of provider cost per credit of output tokens.', example: 11250 }),
    IsNumber(),
    __metadata("design:type", Number)
], CostPerCreditMicroCentsDTO.prototype, "output", void 0);
__decorate([
    ApiProperty({ description: 'Micro-cents of provider cost per credit of cache-read tokens.', example: 225 }),
    IsNumber(),
    __metadata("design:type", Number)
], CostPerCreditMicroCentsDTO.prototype, "cacheRead", void 0);
__decorate([
    ApiProperty({ description: 'Micro-cents of provider cost per credit of cache-write tokens.', example: 2812 }),
    IsNumber(),
    __metadata("design:type", Number)
], CostPerCreditMicroCentsDTO.prototype, "cacheWrite", void 0);
/** Per-token-type margin, in basis points, of the current rate vs. the peg. */
export class PerTypeMarginBpsDTO {
    input;
    output;
    cacheRead;
    cacheWrite;
}
__decorate([
    ApiProperty({ description: 'Margin, in basis points, on input tokens.', example: 78000 }),
    IsNumber(),
    __metadata("design:type", Number)
], PerTypeMarginBpsDTO.prototype, "input", void 0);
__decorate([
    ApiProperty({ description: 'Margin, in basis points, on output tokens.', example: 89000 }),
    IsNumber(),
    __metadata("design:type", Number)
], PerTypeMarginBpsDTO.prototype, "output", void 0);
__decorate([
    ApiProperty({ description: 'Margin, in basis points, on cache-read tokens.', example: 97700 }),
    IsNumber(),
    __metadata("design:type", Number)
], PerTypeMarginBpsDTO.prototype, "cacheRead", void 0);
__decorate([
    ApiProperty({ description: 'Margin, in basis points, on cache-write tokens.', example: 71600 }),
    IsNumber(),
    __metadata("design:type", Number)
], PerTypeMarginBpsDTO.prototype, "cacheWrite", void 0);
/**
 * Margin readout for a tier rate card — works both pre- and post-publish.
 * When `hasPrice` is false (no model price on file yet), every numeric field
 * is zeroed rather than the endpoint throwing.
 */
export class MarginReadoutDTO {
    costPerCreditMicroCents;
    perTypeMarginBps;
    blendedMarginBps;
    hasPrice;
}
__decorate([
    ApiProperty({ type: () => CostPerCreditMicroCentsDTO }),
    ValidateNested(),
    Type(() => CostPerCreditMicroCentsDTO),
    __metadata("design:type", CostPerCreditMicroCentsDTO)
], MarginReadoutDTO.prototype, "costPerCreditMicroCents", void 0);
__decorate([
    ApiProperty({ type: () => PerTypeMarginBpsDTO }),
    ValidateNested(),
    Type(() => PerTypeMarginBpsDTO),
    __metadata("design:type", PerTypeMarginBpsDTO)
], MarginReadoutDTO.prototype, "perTypeMarginBps", void 0);
__decorate([
    ApiProperty({ description: 'Blended margin across all four token types, in basis points.', example: 14200 }),
    IsNumber(),
    __metadata("design:type", Number)
], MarginReadoutDTO.prototype, "blendedMarginBps", void 0);
__decorate([
    ApiProperty({ description: 'Whether a model price was on file to compute this readout against.' }),
    IsBoolean(),
    __metadata("design:type", Boolean)
], MarginReadoutDTO.prototype, "hasPrice", void 0);
