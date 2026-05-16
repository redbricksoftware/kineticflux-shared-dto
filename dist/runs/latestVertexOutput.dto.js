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
exports.LatestVertexOutputDTO = void 0;
const swagger_1 = require("@nestjs/swagger");
/**
 * Wire DTO for
 * `GET /organizations/:orgId/flows/:flowId/vertices/:vertexId/latest-output`.
 *
 * Returns the per-vertex output map from the most recent FlowRun that
 * produced output for the requested vertex. The Data Mapper modal calls
 * this to seed its Source pane when an upstream edge is wired into its
 * `source` input (see
 * `meta/docs/superpowers/specs/2026-05-16-data-mapper-upstream-source-design.md`).
 *
 * All three fields are null when no run for this (flowId, vertexId) has
 * ever produced output — the caller renders the no-run-yet state.
 */
class LatestVertexOutputDTO {
    flowRunId;
    output;
    capturedAt;
}
exports.LatestVertexOutputDTO = LatestVertexOutputDTO;
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        type: String,
        nullable: true,
        format: 'uuid',
        description: 'flowRunId of the run that produced this output. Null when no run yet.',
    }),
    __metadata("design:type", Object)
], LatestVertexOutputDTO.prototype, "flowRunId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        type: Object,
        nullable: true,
        description: "The vertex's serializable output object, keyed by output handle name. " +
            "For Agent this is e.g. { response: '…' }. Null when no run yet.",
    }),
    __metadata("design:type", Object)
], LatestVertexOutputDTO.prototype, "output", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        type: String,
        nullable: true,
        format: 'date-time',
        description: 'finishedAt of the run that produced this output. Null when no run yet.',
    }),
    __metadata("design:type", Object)
], LatestVertexOutputDTO.prototype, "capturedAt", void 0);
