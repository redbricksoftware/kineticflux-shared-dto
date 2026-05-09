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
exports.CurrentRateLimitDTO = void 0;
const swagger_1 = require("@nestjs/swagger");
/**
 * Response shape for `GET /organizations/:orgId/rate-limits`.
 *
 * Each element represents the current sliding-window state for one
 * (vendor, limitName) pair that exists in the `connector_rate_limits` catalog.
 * The array is ordered by `utilizationPct DESC NULLS LAST`.
 *
 * See: `meta/docs/superpowers/specs/2026-05-08-rate-limit-instrumentation-design.md` §7.2
 */
class CurrentRateLimitDTO {
    vendor;
    limitName;
    windowSeconds;
    maxRequests;
    current;
    utilizationPct;
    alertThresholdPct;
    observedAt;
}
exports.CurrentRateLimitDTO = CurrentRateLimitDTO;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Vendor slug, e.g. 'adp', 'slack', 'stripe'. Matches ConnectorRateLimit.vendor.",
        example: 'adp',
        type: String,
    }),
    __metadata("design:type", String)
], CurrentRateLimitDTO.prototype, "vendor", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Named limit bucket, e.g. 'core', 'webhooks', 'chat.postMessage'.",
        example: 'core',
        type: String,
    }),
    __metadata("design:type", String)
], CurrentRateLimitDTO.prototype, "limitName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Window length in seconds from the catalog row.',
        example: 60,
        type: Number,
    }),
    __metadata("design:type", Number)
], CurrentRateLimitDTO.prototype, "windowSeconds", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Vendor-published maximum requests in the window; null when the catalog row is missing.',
        example: 60,
        type: Number,
        nullable: true,
    }),
    __metadata("design:type", Object)
], CurrentRateLimitDTO.prototype, "maxRequests", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Number of calls recorded in the trailing window (ZCARD over the sorted set).',
        example: 42,
        type: Number,
    }),
    __metadata("design:type", Number)
], CurrentRateLimitDTO.prototype, "current", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'floor(current / maxRequests * 100); null when maxRequests is null.',
        example: 70,
        type: Number,
        nullable: true,
    }),
    __metadata("design:type", Object)
], CurrentRateLimitDTO.prototype, "utilizationPct", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Alert threshold percentage from the catalog row; defaults to 80.',
        example: 80,
        type: Number,
    }),
    __metadata("design:type", Number)
], CurrentRateLimitDTO.prototype, "alertThresholdPct", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'ISO 8601 timestamp at the moment the reading was taken.',
        example: '2026-05-09T12:00:00.000Z',
        type: String,
        format: 'date-time',
    }),
    __metadata("design:type", String)
], CurrentRateLimitDTO.prototype, "observedAt", void 0);
