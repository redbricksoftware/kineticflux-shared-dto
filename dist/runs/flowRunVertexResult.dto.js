var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { VertexResultStatusENUM } from '../shared/enums/flowRunVertexResult.enum.js';
/**
 * Wire DTO for `GET /organizations/:orgId/runs/:flowRunId/vertex-results`.
 * Mirrors the entity field-for-field with timestamps serialized as ISO strings.
 */
export class FlowRunVertexResultDTO {
    flowRunVertexResultId;
    organizationId;
    flowRunId;
    vertexId;
    loopVertexId;
    iterationIndex;
    iterationTotal;
    /**
     * Dot-separated outer→inner loop iteration indices (e.g. `'2.0.7'`); null for
     * non-loop vertices and for rows written before the column existed.
     *
     * The read-side half of R2. The column is the writers' convergence key, so
     * nested-loop iterations that used to collapse onto one row now survive as
     * distinct rows — but a client that still dedupes by (vertexId,
     * iterationIndex) collapses them right back, because `iterationIndex` carries
     * only the innermost index and repeats on every outer iteration. Clients must
     * key on this field instead.
     *
     * OPTIONAL rather than definite-assignment (matching `payloadPurgedAt` below)
     * so svc's `toDTO` keeps compiling until it maps the column; once that lands
     * the field is always present. Do not read its ABSENCE as "not in a loop" —
     * check for `null`.
     */
    loopIterationPath;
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
    unpricedCallCount;
    usageEventId;
    modelSlug;
    providerSlug;
    // NOTE: `providerSource` is intentionally NOT a field on this wire DTO. It
    // exists on the entity so the read-side service can decide whether to mask
    // modelSlug/providerSlug — the source flag itself must never reach an
    // org-facing client (that would defeat the point of masking). See
    // FlowRunVertexResult.providerSource's doc comment (SEC-B-01).
    usageOccurredAt;
    payloadPurgedAt;
}
__decorate([
    ApiProperty({ format: 'uuid' }),
    __metadata("design:type", String)
], FlowRunVertexResultDTO.prototype, "flowRunVertexResultId", void 0);
__decorate([
    ApiProperty({ format: 'uuid' }),
    __metadata("design:type", String)
], FlowRunVertexResultDTO.prototype, "organizationId", void 0);
__decorate([
    ApiProperty({ format: 'uuid' }),
    __metadata("design:type", String)
], FlowRunVertexResultDTO.prototype, "flowRunId", void 0);
__decorate([
    ApiProperty({ description: 'Author-assigned vertex id from the flow DAG' }),
    __metadata("design:type", String)
], FlowRunVertexResultDTO.prototype, "vertexId", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Loop vertex that owns this iteration; null for non-loop vertices', nullable: true }),
    __metadata("design:type", Object)
], FlowRunVertexResultDTO.prototype, "loopVertexId", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Zero-based iteration index within the loop; null for non-loop vertices', nullable: true, type: Number }),
    __metadata("design:type", Object)
], FlowRunVertexResultDTO.prototype, "iterationIndex", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Total iterations in the loop run; null for non-loop vertices', nullable: true, type: Number }),
    __metadata("design:type", Object)
], FlowRunVertexResultDTO.prototype, "iterationTotal", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Dot-separated outer→inner loop iteration indices, e.g. "2.0.7"; null for non-loop vertices or rows predating the column. ' +
            'Dedup nested-loop iterations by this, NOT by iterationIndex.',
        example: '2.0.7',
        type: String,
        nullable: true,
    }),
    __metadata("design:type", Object)
], FlowRunVertexResultDTO.prototype, "loopIterationPath", void 0);
__decorate([
    ApiProperty({ description: 'Manifest componentId at run time, e.g. "slack.postMessage"' }),
    __metadata("design:type", String)
], FlowRunVertexResultDTO.prototype, "componentId", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Vendor extracted from componentId, e.g. "slack"', nullable: true }),
    __metadata("design:type", Object)
], FlowRunVertexResultDTO.prototype, "vendor", void 0);
__decorate([
    ApiProperty({ enum: VertexResultStatusENUM }),
    __metadata("design:type", String)
], FlowRunVertexResultDTO.prototype, "status", void 0);
__decorate([
    ApiPropertyOptional({ type: String, nullable: true, format: 'date-time' }),
    __metadata("design:type", Object)
], FlowRunVertexResultDTO.prototype, "startedAt", void 0);
__decorate([
    ApiPropertyOptional({ type: String, nullable: true, format: 'date-time' }),
    __metadata("design:type", Object)
], FlowRunVertexResultDTO.prototype, "finishedAt", void 0);
__decorate([
    ApiPropertyOptional({ type: Number, nullable: true }),
    __metadata("design:type", Object)
], FlowRunVertexResultDTO.prototype, "durationMs", void 0);
__decorate([
    ApiPropertyOptional({ type: Object, nullable: true }),
    __metadata("design:type", Object)
], FlowRunVertexResultDTO.prototype, "inputSummary", void 0);
__decorate([
    ApiPropertyOptional({ type: Object, nullable: true }),
    __metadata("design:type", Object)
], FlowRunVertexResultDTO.prototype, "outputSummary", void 0);
__decorate([
    ApiPropertyOptional({ type: Object, nullable: true }),
    __metadata("design:type", Object)
], FlowRunVertexResultDTO.prototype, "error", void 0);
__decorate([
    ApiPropertyOptional({ type: String, nullable: true }),
    __metadata("design:type", Object)
], FlowRunVertexResultDTO.prototype, "skipReason", void 0);
__decorate([
    ApiPropertyOptional({ type: String, nullable: true, format: 'uuid' }),
    __metadata("design:type", Object)
], FlowRunVertexResultDTO.prototype, "reusedFromRunId", void 0);
__decorate([
    ApiProperty({ description: 'Monotonic per-run sequence; ORDER BY this for deterministic ordering' }),
    __metadata("design:type", String)
], FlowRunVertexResultDTO.prototype, "eventSeq", void 0);
__decorate([
    ApiProperty({ type: String, format: 'date-time' }),
    __metadata("design:type", String)
], FlowRunVertexResultDTO.prototype, "createdAt", void 0);
__decorate([
    ApiProperty({ type: String, example: '0', description: 'LLM input tokens consumed (bigint serialized as string)' }),
    __metadata("design:type", String)
], FlowRunVertexResultDTO.prototype, "inputTokens", void 0);
__decorate([
    ApiProperty({ type: String, example: '0', description: 'LLM output tokens consumed (bigint serialized as string)' }),
    __metadata("design:type", String)
], FlowRunVertexResultDTO.prototype, "outputTokens", void 0);
__decorate([
    ApiProperty({ type: String, example: '0', description: 'Prompt cache creation tokens (bigint serialized as string)' }),
    __metadata("design:type", String)
], FlowRunVertexResultDTO.prototype, "cacheCreationTokens", void 0);
__decorate([
    ApiProperty({ type: String, example: '0', description: 'Prompt cache read tokens (bigint serialized as string)' }),
    __metadata("design:type", String)
], FlowRunVertexResultDTO.prototype, "cacheReadTokens", void 0);
__decorate([
    ApiProperty({ type: String, example: '0', description: 'Total cost in micros-USD (bigint serialized as string; 1e-6 USD precision)' }),
    __metadata("design:type", String)
], FlowRunVertexResultDTO.prototype, "costMicros", void 0);
__decorate([
    ApiPropertyOptional({ type: Number, example: 0, description: 'How many model calls of this vertex have a price that is not known. When it is not 0, costMicros is only the known part of the cost. Absent from an older svc.' }),
    __metadata("design:type", Number)
], FlowRunVertexResultDTO.prototype, "unpricedCallCount", void 0);
__decorate([
    ApiPropertyOptional({ type: String, format: 'uuid', nullable: true, description: 'token-svc usage_events.id; null when the record has not yet been confirmed by token-svc' }),
    __metadata("design:type", Object)
], FlowRunVertexResultDTO.prototype, "usageEventId", void 0);
__decorate([
    ApiPropertyOptional({ type: String, nullable: true, description: 'LLM model slug at time of call, e.g. "claude-sonnet-5-6"' }),
    __metadata("design:type", Object)
], FlowRunVertexResultDTO.prototype, "modelSlug", void 0);
__decorate([
    ApiPropertyOptional({ type: String, nullable: true, description: 'LLM provider slug at time of call, e.g. "anthropic"' }),
    __metadata("design:type", Object)
], FlowRunVertexResultDTO.prototype, "providerSlug", void 0);
__decorate([
    ApiPropertyOptional({ type: String, format: 'date-time', nullable: true, description: 'Original timestamp of the LLM call; null for rows predating the column' }),
    __metadata("design:type", Object)
], FlowRunVertexResultDTO.prototype, "usageOccurredAt", void 0);
__decorate([
    ApiPropertyOptional({ description: 'When payload data was purged by retention worker', type: String, format: 'date-time', nullable: true }),
    __metadata("design:type", Object)
], FlowRunVertexResultDTO.prototype, "payloadPurgedAt", void 0);
