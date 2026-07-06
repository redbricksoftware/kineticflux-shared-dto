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
import { IsNumberString } from 'class-validator';
/**
 * Org credit balance (grants − spent, floored). All four fields are `bigint`
 * micro-credit/credit quantities on the server (`CreditLedgerService`) —
 * stringified at the response boundary the same way token-svc's money
 * fields are (see cost/usageRollup.dto.ts).
 */
export class CreditBalanceDTO {
    grantedCredits;
    spentMicro;
    spentCredits;
    remainingCredits;
}
__decorate([
    ApiProperty({ description: 'Total credits granted to the org, BIGINT-safe stringified.', example: '1000' }),
    IsNumberString({ no_symbols: true }),
    __metadata("design:type", String)
], CreditBalanceDTO.prototype, "grantedCredits", void 0);
__decorate([
    ApiProperty({ description: 'Total micro-credits spent (1 credit = 1_000_000 micro-credits), BIGINT-safe stringified.', example: '250000000' }),
    IsNumberString({ no_symbols: true }),
    __metadata("design:type", String)
], CreditBalanceDTO.prototype, "spentMicro", void 0);
__decorate([
    ApiProperty({ description: 'Spent credits, floored from spentMicro (rounds in the client’s favor), BIGINT-safe stringified.', example: '250' }),
    IsNumberString({ no_symbols: true }),
    __metadata("design:type", String)
], CreditBalanceDTO.prototype, "spentCredits", void 0);
__decorate([
    ApiProperty({ description: 'Remaining credits (grantedCredits − spentCredits, floored at 0), BIGINT-safe stringified.', example: '750' }),
    IsNumberString({ no_symbols: true }),
    __metadata("design:type", String)
], CreditBalanceDTO.prototype, "remainingCredits", void 0);
