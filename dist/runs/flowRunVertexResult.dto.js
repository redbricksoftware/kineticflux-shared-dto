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
    loopVertexId;
    iterationIndex;
    iterationTotal;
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
    // === Cost tracking fields (added 2026-05-21) ===
    inputTokens;
    outputTokens;
    cacheCreationTokens;
    cacheReadTokens;
    costMicros;
    usageEventId;
    modelSlug;
    providerSlug;
    usageOccurredAt;
    payloadPurgedAt;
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
    (0, swagger_1.ApiPropertyOptional)({ description: 'Loop vertex that owns this iteration; null for non-loop vertices', nullable: true }),
    __metadata("design:type", Object)
], FlowRunVertexResultDTO.prototype, "loopVertexId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Zero-based iteration index within the loop; null for non-loop vertices', nullable: true, type: Number }),
    __metadata("design:type", Object)
], FlowRunVertexResultDTO.prototype, "iterationIndex", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Total iterations in the loop run; null for non-loop vertices', nullable: true, type: Number }),
    __metadata("design:type", Object)
], FlowRunVertexResultDTO.prototype, "iterationTotal", void 0);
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
__decorate([
    (0, swagger_1.ApiProperty)({ type: String, example: '0', description: 'LLM input tokens consumed (bigint serialized as string)' }),
    __metadata("design:type", String)
], FlowRunVertexResultDTO.prototype, "inputTokens", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: String, example: '0', description: 'LLM output tokens consumed (bigint serialized as string)' }),
    __metadata("design:type", String)
], FlowRunVertexResultDTO.prototype, "outputTokens", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: String, example: '0', description: 'Prompt cache creation tokens (bigint serialized as string)' }),
    __metadata("design:type", String)
], FlowRunVertexResultDTO.prototype, "cacheCreationTokens", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: String, example: '0', description: 'Prompt cache read tokens (bigint serialized as string)' }),
    __metadata("design:type", String)
], FlowRunVertexResultDTO.prototype, "cacheReadTokens", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: String, example: '0', description: 'Total cost in micros-USD (bigint serialized as string; 1e-6 USD precision)' }),
    __metadata("design:type", String)
], FlowRunVertexResultDTO.prototype, "costMicros", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ type: String, format: 'uuid', nullable: true, description: 'token-svc usage_events.id; null when the record has not yet been confirmed by token-svc' }),
    __metadata("design:type", Object)
], FlowRunVertexResultDTO.prototype, "usageEventId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ type: String, nullable: true, description: 'LLM model slug at time of call, e.g. "claude-sonnet-4-5"' }),
    __metadata("design:type", Object)
], FlowRunVertexResultDTO.prototype, "modelSlug", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ type: String, nullable: true, description: 'LLM provider slug at time of call, e.g. "anthropic"' }),
    __metadata("design:type", Object)
], FlowRunVertexResultDTO.prototype, "providerSlug", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ type: String, format: 'date-time', nullable: true, description: 'Original timestamp of the LLM call; null for rows predating the column' }),
    __metadata("design:type", Object)
], FlowRunVertexResultDTO.prototype, "usageOccurredAt", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'When payload data was purged by retention worker', type: String, format: 'date-time', nullable: true }),
    __metadata("design:type", Object)
], FlowRunVertexResultDTO.prototype, "payloadPurgedAt", void 0);
