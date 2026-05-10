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
exports.UpdateConnectorRateLimitDTO = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
/**
 * DTO for updating a `ConnectorRateLimit` catalog row.
 *
 * No public CRUD endpoint exists in v1 (rows are managed via migration).
 * Ships now so the future Settings → Connectors UI has a ready type.
 * `connectorId`, `vendor`, `limitName`, and `organizationId` are identity
 * fields — they cannot be changed via update.
 *
 * See: `meta/docs/superpowers/specs/2026-05-08-rate-limit-instrumentation-design.md` §12
 */
class UpdateConnectorRateLimitDTO {
    maxRequests;
    windowSeconds;
    alertThresholdPct;
    notes;
}
exports.UpdateConnectorRateLimitDTO = UpdateConnectorRateLimitDTO;
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'New vendor-published maximum requests in the window.',
        example: 100,
        type: Number,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    __metadata("design:type", Number)
], UpdateConnectorRateLimitDTO.prototype, "maxRequests", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'New window duration in seconds.',
        example: 3600,
        type: Number,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    __metadata("design:type", Number)
], UpdateConnectorRateLimitDTO.prototype, "windowSeconds", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'New utilization percentage threshold for RATE_LIMIT_HIGH alerts (1–99).',
        example: 75,
        type: Number,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(99),
    __metadata("design:type", Number)
], UpdateConnectorRateLimitDTO.prototype, "alertThresholdPct", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Updated source reference (vendor docs URL, ticket reference, etc.).',
        example: 'https://developers.adp.com/docs/rate-limits',
        type: String,
        nullable: true,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(4000),
    __metadata("design:type", String)
], UpdateConnectorRateLimitDTO.prototype, "notes", void 0);
