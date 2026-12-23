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
import { IsInt, IsNumber, IsNumberString, IsOptional, IsString, Min } from 'class-validator';
/**
 * A single realized-margin reconciliation row: revenue (credits actually
 * charged, valued at the peg) vs. actual provider cost, for one grouping key
 * (tier / org / period). The admin recon endpoint returns a bare ARRAY of
 * these rows (no `items` wrapper) — see admin-credit-recon.controller.ts.
 */
export class CreditReconciliationRowDTO {
    key;
    creditsMicro;
    costCents;
    revenueMicroCents;
    realizedMarginBps;
    unknownCostEventCount;
}
__decorate([
    ApiProperty({ description: 'Grouping key value (tier key, org id, or period label, depending on ?groupBy).', example: 'DEEP' }),
    IsString(),
    __metadata("design:type", String)
], CreditReconciliationRowDTO.prototype, "key", void 0);
__decorate([
    ApiProperty({ description: 'Micro-credits charged in this group, BIGINT-safe stringified.', example: '125000000' }),
    IsNumberString({ no_symbols: true }),
    __metadata("design:type", String)
], CreditReconciliationRowDTO.prototype, "creditsMicro", void 0);
__decorate([
    ApiProperty({ description: 'Actual provider cost in cents for this group, BIGINT-safe stringified.', example: '98' }),
    IsNumberString({ no_symbols: true }),
    __metadata("design:type", String)
], CreditReconciliationRowDTO.prototype, "costCents", void 0);
__decorate([
    ApiProperty({ description: 'Revenue in micro-cents (credits valued at the peg) for this group, BIGINT-safe stringified.', example: '1237500' }),
    IsNumberString({ no_symbols: true }),
    __metadata("design:type", String)
], CreditReconciliationRowDTO.prototype, "revenueMicroCents", void 0);
__decorate([
    ApiProperty({ description: 'Realized margin for this group, in basis points.', example: 14200 }),
    IsNumber(),
    __metadata("design:type", Number)
], CreditReconciliationRowDTO.prototype, "realizedMarginBps", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Events of this group with an unknown cost, which costCents and the margin leave out.', example: 0 }),
    IsOptional(),
    IsInt(),
    Min(0),
    __metadata("design:type", Number)
], CreditReconciliationRowDTO.prototype, "unknownCostEventCount", void 0);
