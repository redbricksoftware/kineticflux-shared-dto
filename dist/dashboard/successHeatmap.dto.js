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
exports.SuccessHeatmapDTO = exports.SuccessHeatmapCellDTO = void 0;
const swagger_1 = require("@nestjs/swagger");
/**
 * One cell of the execution-success heatmap — a (flow, calendar-day) bucket
 * over the fixed 30-day window. Sparse: only flow/day pairs with at least
 * one run produce a cell.
 *
 * The widget renders one column per day for the last 30 days regardless of
 * the global time-range selector (the selector is greyed for this card).
 * Overrides spec §5.8 which originally specified a 24h × hour-of-day grid.
 */
class SuccessHeatmapCellDTO {
    flowId;
    bucket;
    successPct;
    totalRuns;
}
exports.SuccessHeatmapCellDTO = SuccessHeatmapCellDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Flow id.', example: '6f2c7e1a-7b1d-4e1d-9f2e-2a8b1c4d6e10', type: String, format: 'uuid' }),
    __metadata("design:type", String)
], SuccessHeatmapCellDTO.prototype, "flowId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Calendar day in UTC (ISO `YYYY-MM-DD`).', example: '2026-05-03', type: String }),
    __metadata("design:type", String)
], SuccessHeatmapCellDTO.prototype, "bucket", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Percentage of runs in this bucket whose status is SUCCEEDED (0-100).', example: 96.5, type: Number }),
    __metadata("design:type", Number)
], SuccessHeatmapCellDTO.prototype, "successPct", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Total runs in this bucket.', example: 124, type: Number }),
    __metadata("design:type", Number)
], SuccessHeatmapCellDTO.prototype, "totalRuns", void 0);
/**
 * Execution-success heatmap payload. `flowIds` is the ordered y-axis (most-
 * recent activity first, capped at 12 per spec §5.8); `cells` is sparse so a
 * flow with traffic in only some hours is not padded with zeros on the wire.
 */
class SuccessHeatmapDTO {
    flowIds;
    flowNames;
    cells;
}
exports.SuccessHeatmapDTO = SuccessHeatmapDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Ordered y-axis of flow ids (max 12 per spec). Names are looked up client-side via existing flow caches.', type: [String] }),
    __metadata("design:type", Array)
], SuccessHeatmapDTO.prototype, "flowIds", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Human-readable name keyed by `flowId`. Included so the widget does not need a second round-trip for names.', type: 'object', additionalProperties: { type: 'string' }, example: { '6f2c7e1a-7b1d-4e1d-9f2e-2a8b1c4d6e10': 'Slack Welcome' } }),
    __metadata("design:type", Object)
], SuccessHeatmapDTO.prototype, "flowNames", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Sparse cells — only flow/hour pairs with at least one run are present.', type: [SuccessHeatmapCellDTO] }),
    __metadata("design:type", Array)
], SuccessHeatmapDTO.prototype, "cells", void 0);
