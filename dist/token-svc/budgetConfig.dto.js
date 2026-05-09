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
exports.OrgBudgetConfigDTO = exports.UpdateOrgBudgetConfigDTO = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const moneyOpts = { description: 'Money amount in integer cents (BIGINT-safe string).', type: String, example: '10000000' };
class UpdateOrgBudgetConfigDTO {
    yearlyWarningCents;
    yearlyCutoffCents;
    monthlyWarningCents;
    monthlyCutoffCents;
    weeklyWarningCents;
    weeklyCutoffCents;
    dailyWarningCents;
    dailyCutoffCents;
}
exports.UpdateOrgBudgetConfigDTO = UpdateOrgBudgetConfigDTO;
__decorate([
    (0, swagger_1.ApiProperty)(moneyOpts),
    (0, class_validator_1.IsNumberString)({ no_symbols: true }),
    __metadata("design:type", String)
], UpdateOrgBudgetConfigDTO.prototype, "yearlyWarningCents", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(moneyOpts),
    (0, class_validator_1.IsNumberString)({ no_symbols: true }),
    __metadata("design:type", String)
], UpdateOrgBudgetConfigDTO.prototype, "yearlyCutoffCents", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(moneyOpts),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumberString)({ no_symbols: true }),
    __metadata("design:type", Object)
], UpdateOrgBudgetConfigDTO.prototype, "monthlyWarningCents", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(moneyOpts),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumberString)({ no_symbols: true }),
    __metadata("design:type", Object)
], UpdateOrgBudgetConfigDTO.prototype, "monthlyCutoffCents", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(moneyOpts),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumberString)({ no_symbols: true }),
    __metadata("design:type", Object)
], UpdateOrgBudgetConfigDTO.prototype, "weeklyWarningCents", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(moneyOpts),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumberString)({ no_symbols: true }),
    __metadata("design:type", Object)
], UpdateOrgBudgetConfigDTO.prototype, "weeklyCutoffCents", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(moneyOpts),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumberString)({ no_symbols: true }),
    __metadata("design:type", Object)
], UpdateOrgBudgetConfigDTO.prototype, "dailyWarningCents", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(moneyOpts),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumberString)({ no_symbols: true }),
    __metadata("design:type", Object)
], UpdateOrgBudgetConfigDTO.prototype, "dailyCutoffCents", void 0);
class OrgBudgetConfigDTO {
    orgId;
    yearlyWarningCents;
    yearlyCutoffCents;
    monthlyWarningCents;
    monthlyCutoffCents;
    weeklyWarningCents;
    weeklyCutoffCents;
    dailyWarningCents;
    dailyCutoffCents;
    currency;
}
exports.OrgBudgetConfigDTO = OrgBudgetConfigDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Owning organization id.', type: String, format: 'uuid' }),
    __metadata("design:type", String)
], OrgBudgetConfigDTO.prototype, "orgId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(moneyOpts),
    __metadata("design:type", String)
], OrgBudgetConfigDTO.prototype, "yearlyWarningCents", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(moneyOpts),
    __metadata("design:type", String)
], OrgBudgetConfigDTO.prototype, "yearlyCutoffCents", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(moneyOpts),
    __metadata("design:type", Object)
], OrgBudgetConfigDTO.prototype, "monthlyWarningCents", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(moneyOpts),
    __metadata("design:type", Object)
], OrgBudgetConfigDTO.prototype, "monthlyCutoffCents", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(moneyOpts),
    __metadata("design:type", Object)
], OrgBudgetConfigDTO.prototype, "weeklyWarningCents", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(moneyOpts),
    __metadata("design:type", Object)
], OrgBudgetConfigDTO.prototype, "weeklyCutoffCents", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(moneyOpts),
    __metadata("design:type", Object)
], OrgBudgetConfigDTO.prototype, "dailyWarningCents", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(moneyOpts),
    __metadata("design:type", Object)
], OrgBudgetConfigDTO.prototype, "dailyCutoffCents", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'ISO-4217 currency code copied from the org.', example: 'USD', type: String }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(3, 3),
    (0, class_validator_1.Matches)(/^[A-Z]{3}$/),
    __metadata("design:type", String)
], OrgBudgetConfigDTO.prototype, "currency", void 0);
