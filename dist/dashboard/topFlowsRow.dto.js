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
exports.TopFlowsRowDTO = void 0;
const swagger_1 = require("@nestjs/swagger");
/**
 * Per-flow row for the "Top flows by volume + success rate" widget.
 */
class TopFlowsRowDTO {
    flowId;
    flowName;
    totalRuns;
    successPct;
}
exports.TopFlowsRowDTO = TopFlowsRowDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Flow id.', example: '6f2c7e1a-7b1d-4e1d-9f2e-2a8b1c4d6e10', type: String, format: 'uuid' }),
    __metadata("design:type", String)
], TopFlowsRowDTO.prototype, "flowId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'User-visible flow name at the time of the query.', example: 'Slack Welcome', type: String }),
    __metadata("design:type", String)
], TopFlowsRowDTO.prototype, "flowName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Total runs for this flow in the window.', example: 1234, type: Number }),
    __metadata("design:type", Number)
], TopFlowsRowDTO.prototype, "totalRuns", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Percentage of runs whose status is SUCCEEDED (0-100).', example: 99.2, type: Number }),
    __metadata("design:type", Number)
], TopFlowsRowDTO.prototype, "successPct", void 0);
