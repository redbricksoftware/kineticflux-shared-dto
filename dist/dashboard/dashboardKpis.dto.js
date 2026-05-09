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
exports.DashboardKpisDTO = exports.KpiValueDTO = void 0;
const swagger_1 = require("@nestjs/swagger");
/**
 * Single KPI value with its previous-window comparison.
 */
class KpiValueDTO {
    current;
    previous;
    deltaPct;
    deltaDirection;
}
exports.KpiValueDTO = KpiValueDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Value over the current window.', example: 1234, type: Number }),
    __metadata("design:type", Number)
], KpiValueDTO.prototype, "current", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Value over the immediately preceding equal-length window; null when no prior data.', example: 1100, type: Number, nullable: true }),
    __metadata("design:type", Object)
], KpiValueDTO.prototype, "previous", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Percentage change current vs previous; null when previous is 0 or null.', example: 12.18, type: Number, nullable: true }),
    __metadata("design:type", Object)
], KpiValueDTO.prototype, "deltaPct", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Direction summary derived from deltaPct.', example: 'UP', enum: ['UP', 'DOWN', 'FLAT'] }),
    __metadata("design:type", String)
], KpiValueDTO.prototype, "deltaDirection", void 0);
/**
 * Headline KPI strip — five at-a-glance numbers for the dashboard top row.
 *
 * `slaCompliancePct` in v1 = `100 - errorRatePct.current` (no per-flow SLA
 * targets exist yet — see spec §11 Q4). The DTO shape is stable so the math
 * can swap without changing the wire contract.
 */
class DashboardKpisDTO {
    activeConnectors;
    eventsPerMin;
    errorRatePct;
    avgLatencyMs;
    slaCompliancePct;
    generatedAt;
    windowStart;
    windowEnd;
}
exports.DashboardKpisDTO = DashboardKpisDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Distinct connector vendors appearing in any active flow over the window.', type: () => KpiValueDTO }),
    __metadata("design:type", KpiValueDTO)
], DashboardKpisDTO.prototype, "activeConnectors", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Average flow runs per minute over the window.', type: () => KpiValueDTO }),
    __metadata("design:type", KpiValueDTO)
], DashboardKpisDTO.prototype, "eventsPerMin", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Failed/timed-out runs as a percentage of total terminal runs (0-100).', type: () => KpiValueDTO }),
    __metadata("design:type", KpiValueDTO)
], DashboardKpisDTO.prototype, "errorRatePct", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Mean (finishedAt - startedAt) in milliseconds over terminal runs in the window.', type: () => KpiValueDTO }),
    __metadata("design:type", KpiValueDTO)
], DashboardKpisDTO.prototype, "avgLatencyMs", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'SLA compliance percentage (0-100). v1 reduces to (100 - errorRatePct).', type: () => KpiValueDTO }),
    __metadata("design:type", KpiValueDTO)
], DashboardKpisDTO.prototype, "slaCompliancePct", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'ISO timestamp the snapshot was generated.', example: '2026-05-09T12:00:00.000Z', type: String, format: 'date-time' }),
    __metadata("design:type", String)
], DashboardKpisDTO.prototype, "generatedAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'ISO timestamp marking the start of the current window.', example: '2026-05-08T12:00:00.000Z', type: String, format: 'date-time' }),
    __metadata("design:type", String)
], DashboardKpisDTO.prototype, "windowStart", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'ISO timestamp marking the end of the current window.', example: '2026-05-09T12:00:00.000Z', type: String, format: 'date-time' }),
    __metadata("design:type", String)
], DashboardKpisDTO.prototype, "windowEnd", void 0);
