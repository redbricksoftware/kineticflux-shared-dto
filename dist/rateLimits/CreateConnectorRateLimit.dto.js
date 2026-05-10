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
exports.CreateConnectorRateLimitDTO = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
/**
 * DTO for creating a `ConnectorRateLimit` catalog row.
 *
 * No public CRUD endpoint exists in v1 (rows are inserted via migration).
 * Ships now so the future Settings → Connectors UI has a ready type.
 *
 * See: `meta/docs/superpowers/specs/2026-05-08-rate-limit-instrumentation-design.md` §12
 */
class CreateConnectorRateLimitDTO {
    connectorId;
    vendor;
    limitName;
    maxRequests;
    windowSeconds;
    alertThresholdPct;
    notes;
    organizationId;
}
exports.CreateConnectorRateLimitDTO = CreateConnectorRateLimitDTO;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'FK to the parent Connector catalog row.',
        example: 'b6c7e3f0-1d4f-4a3b-9b1d-0a8e9f2c1234',
        type: String,
        format: 'uuid',
    }),
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], CreateConnectorRateLimitDTO.prototype, "connectorId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Denormalized vendor slug — e.g. 'adp', 'slack', 'stripe'.",
        example: 'adp',
        type: String,
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(64),
    __metadata("design:type", String)
], CreateConnectorRateLimitDTO.prototype, "vendor", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Named limit bucket — e.g. 'core', 'webhooks', 'chat.postMessage'.",
        example: 'core',
        type: String,
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(64),
    __metadata("design:type", String)
], CreateConnectorRateLimitDTO.prototype, "limitName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Vendor-published maximum requests in the window.',
        example: 60,
        type: Number,
    }),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    __metadata("design:type", Number)
], CreateConnectorRateLimitDTO.prototype, "maxRequests", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Window duration in seconds.',
        example: 60,
        type: Number,
    }),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    __metadata("design:type", Number)
], CreateConnectorRateLimitDTO.prototype, "windowSeconds", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Utilization percentage at which a RATE_LIMIT_HIGH alert fires. Default 80.',
        example: 80,
        type: Number,
        default: 80,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    (0, class_validator_1.Max)(99),
    __metadata("design:type", Number)
], CreateConnectorRateLimitDTO.prototype, "alertThresholdPct", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Source reference for the limit value (vendor docs URL, etc.).',
        example: 'https://developers.adp.com/docs/rate-limits',
        type: String,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(4000),
    __metadata("design:type", String)
], CreateConnectorRateLimitDTO.prototype, "notes", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Organization id for a per-org override; omit for global default.',
        example: '11111111-1111-1111-1111-111111111111',
        type: String,
        format: 'uuid',
        nullable: true,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], CreateConnectorRateLimitDTO.prototype, "organizationId", void 0);
