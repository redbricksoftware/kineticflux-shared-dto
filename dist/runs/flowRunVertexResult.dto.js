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
exports.FlowRunVertexResultDTO = void 0;
const swagger_1 = require("@nestjs/swagger");
const flowRunVertexResult_enum_1 = require("../shared/enums/flowRunVertexResult.enum");
/**
 * Wire DTO for `GET /organizations/:orgId/runs/:flowRunId/vertex-results`.
 * Mirrors the entity field-for-field with timestamps serialized as ISO strings.
 */
class FlowRunVertexResultDTO {
    flowRunVertexResultId;
    organizationId;
    flowRunId;
    vertexId;
    componentId;
    vendor;
    status;
    startedAt;
    finishedAt;
    durationMs;
    inputSummary;
    outputSummary;
    error;
    skipReason;
    reusedFromRunId;
    eventSeq;
    createdAt;
}
exports.FlowRunVertexResultDTO = FlowRunVertexResultDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ format: 'uuid' }),
    __metadata("design:type", String)
], FlowRunVertexResultDTO.prototype, "flowRunVertexResultId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ format: 'uuid' }),
    __metadata("design:type", String)
], FlowRunVertexResultDTO.prototype, "organizationId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ format: 'uuid' }),
    __metadata("design:type", String)
], FlowRunVertexResultDTO.prototype, "flowRunId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Author-assigned vertex id from the flow DAG' }),
    __metadata("design:type", String)
], FlowRunVertexResultDTO.prototype, "vertexId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Manifest componentId at run time, e.g. "slack.postMessage"' }),
    __metadata("design:type", String)
], FlowRunVertexResultDTO.prototype, "componentId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Vendor extracted from componentId, e.g. "slack"', nullable: true }),
    __metadata("design:type", Object)
], FlowRunVertexResultDTO.prototype, "vendor", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: flowRunVertexResult_enum_1.VertexResultStatusENUM }),
    __metadata("design:type", String)
], FlowRunVertexResultDTO.prototype, "status", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ type: String, nullable: true, format: 'date-time' }),
    __metadata("design:type", Object)
], FlowRunVertexResultDTO.prototype, "startedAt", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ type: String, nullable: true, format: 'date-time' }),
    __metadata("design:type", Object)
], FlowRunVertexResultDTO.prototype, "finishedAt", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ type: Number, nullable: true }),
    __metadata("design:type", Object)
], FlowRunVertexResultDTO.prototype, "durationMs", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ type: Object, nullable: true }),
    __metadata("design:type", Object)
], FlowRunVertexResultDTO.prototype, "inputSummary", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ type: Object, nullable: true }),
    __metadata("design:type", Object)
], FlowRunVertexResultDTO.prototype, "outputSummary", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ type: Object, nullable: true }),
    __metadata("design:type", Object)
], FlowRunVertexResultDTO.prototype, "error", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ type: String, nullable: true }),
    __metadata("design:type", Object)
], FlowRunVertexResultDTO.prototype, "skipReason", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ type: String, nullable: true, format: 'uuid' }),
    __metadata("design:type", Object)
], FlowRunVertexResultDTO.prototype, "reusedFromRunId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Monotonic per-run sequence; ORDER BY this for deterministic ordering' }),
    __metadata("design:type", String)
], FlowRunVertexResultDTO.prototype, "eventSeq", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: String, format: 'date-time' }),
    __metadata("design:type", String)
], FlowRunVertexResultDTO.prototype, "createdAt", void 0);
