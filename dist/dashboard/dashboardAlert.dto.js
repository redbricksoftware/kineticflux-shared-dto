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
exports.DashboardAlertDTO = void 0;
const swagger_1 = require("@nestjs/swagger");
const alert_enum_1 = require("../alerts/alert.enum");
/**
 * Thin per-alert row for the dashboard "Recent alerts" widget. Mapped from
 * `AlertRowDTO` by the dashboard's alerts service. The fuller `AlertRowDTO`
 * remains available via `GET /organizations/:orgId/alerts` for the dedicated
 * alerts surface; this DTO is intentionally minimal so the dashboard widget
 * stays cheap.
 */
class DashboardAlertDTO {
    alertId;
    severity;
    title;
    ageMs;
    sourceRunId;
}
exports.DashboardAlertDTO = DashboardAlertDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Alert id.', example: '8d3b1f2a-9b1c-4f3e-8d6e-1c2a3b4c5d6e', type: String, format: 'uuid' }),
    __metadata("design:type", String)
], DashboardAlertDTO.prototype, "alertId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Severity bucket.', enum: alert_enum_1.AlertSeverityENUM, enumName: 'AlertSeverityENUM', example: alert_enum_1.AlertSeverityENUM.ERROR }),
    __metadata("design:type", String)
], DashboardAlertDTO.prototype, "severity", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Short title (max 200 chars).', example: 'Flow "Slack Welcome" failed', type: String }),
    __metadata("design:type", String)
], DashboardAlertDTO.prototype, "title", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Server-computed milliseconds since the alert was first observed.', example: 60000, type: Number }),
    __metadata("design:type", Number)
], DashboardAlertDTO.prototype, "ageMs", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'When the alert is sourced from a single run, that runId — used for the "open in run inspector" deep link.', example: null, type: String, format: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], DashboardAlertDTO.prototype, "sourceRunId", void 0);
