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
import { Type } from 'class-transformer';
import { IsArray, IsObject, IsOptional, IsString, Matches, ValidateNested } from 'class-validator';
import { IsFiniteNumberRecord } from '../shared/validators/finiteNumberRecord.validator.js';
/**
 * Request-side sanity ceilings for the cost-estimator's numeric maps. They are
 * NOT the estimator's product limits — svc clamps loop iterations to 100_000
 * and warns — they exist so a value that could never describe a real graph is
 * refused as a 400 instead of riding into the cost arithmetic (where it becomes
 * an Infinity/NaN money string or an unbounded simulation loop).
 */
export const COST_ESTIMATE_MAX_SAMPLE_CHARS = 1_000_000_000;
export const COST_ESTIMATE_MAX_ITERATIONS = 1_000_000;
export class CostEstimateRequestDTO {
    flowData;
    sampleSizesByVertexId;
    iterationsByLoopVertexId;
    expectedIterationsByAgentVertexId;
}
__decorate([
    ApiProperty({ description: 'Inline flow graph being estimated. Same shape as Flow.data.', type: 'object', additionalProperties: true }),
    IsObject(),
    __metadata("design:type", Object)
], CostEstimateRequestDTO.prototype, "flowData", void 0);
__decorate([
    ApiProperty({ description: `Resolved char-size sample per vertex id. Each value must be a finite number in [0, ${COST_ESTIMATE_MAX_SAMPLE_CHARS}].`, type: 'object', additionalProperties: { type: 'number' } }),
    IsObject(),
    IsFiniteNumberRecord({ min: 0, max: COST_ESTIMATE_MAX_SAMPLE_CHARS }),
    __metadata("design:type", Object)
], CostEstimateRequestDTO.prototype, "sampleSizesByVertexId", void 0);
__decorate([
    ApiPropertyOptional({ description: `Per-Loop iteration override. Each value must be a finite number in [0, ${COST_ESTIMATE_MAX_ITERATIONS}]; the estimator additionally clamps to 100000 and warns.`, type: 'object', additionalProperties: { type: 'number' } }),
    IsObject(),
    IsFiniteNumberRecord({ min: 0, max: COST_ESTIMATE_MAX_ITERATIONS }),
    IsOptional(),
    __metadata("design:type", Object)
], CostEstimateRequestDTO.prototype, "iterationsByLoopVertexId", void 0);
__decorate([
    ApiPropertyOptional({ description: `Per-Agent expected-iteration override. Each value must be a finite number in [0, ${COST_ESTIMATE_MAX_ITERATIONS}].`, type: 'object', additionalProperties: { type: 'number' } }),
    IsObject(),
    IsFiniteNumberRecord({ min: 0, max: COST_ESTIMATE_MAX_ITERATIONS }),
    IsOptional(),
    __metadata("design:type", Object)
], CostEstimateRequestDTO.prototype, "expectedIterationsByAgentVertexId", void 0);
export class CostEstimateVertexDTO {
    vertexId;
    componentName;
    lowUsd;
    expectedUsd;
    highUsd;
    resolvedModelId;
    notes;
    llmVendor;
    inputTokens;
    outputTokens;
    agentExpectedIterations;
    agentMaxIterations;
    loopIterationsUsed;
    loopIterationsSource;
    cacheableInputTokens;
    freshInputTokens;
}
__decorate([
    ApiProperty(),
    IsString(),
    __metadata("design:type", String)
], CostEstimateVertexDTO.prototype, "vertexId", void 0);
__decorate([
    ApiProperty(),
    IsString(),
    __metadata("design:type", String)
], CostEstimateVertexDTO.prototype, "componentName", void 0);
__decorate([
    ApiProperty({ description: 'numeric(12,6)-stringified low USD' }),
    IsString(),
    Matches(/^\d+(\.\d+)?$/, { message: 'lowUsd must be a non-negative decimal string (e.g. "0.000001")' }),
    __metadata("design:type", String)
], CostEstimateVertexDTO.prototype, "lowUsd", void 0);
__decorate([
    ApiProperty({ description: 'numeric(12,6)-stringified expected USD' }),
    IsString(),
    Matches(/^\d+(\.\d+)?$/, { message: 'expectedUsd must be a non-negative decimal string (e.g. "0.000002")' }),
    __metadata("design:type", String)
], CostEstimateVertexDTO.prototype, "expectedUsd", void 0);
__decorate([
    ApiProperty({ description: 'numeric(12,6)-stringified high USD' }),
    IsString(),
    Matches(/^\d+(\.\d+)?$/, { message: 'highUsd must be a non-negative decimal string (e.g. "0.000003")' }),
    __metadata("design:type", String)
], CostEstimateVertexDTO.prototype, "highUsd", void 0);
__decorate([
    ApiProperty({ nullable: true }),
    IsOptional(),
    IsString(),
    __metadata("design:type", Object)
], CostEstimateVertexDTO.prototype, "resolvedModelId", void 0);
__decorate([
    ApiPropertyOptional(),
    IsOptional(),
    IsString(),
    __metadata("design:type", String)
], CostEstimateVertexDTO.prototype, "notes", void 0);
__decorate([
    ApiPropertyOptional({ description: 'LLM vendor slug (e.g., "anthropic", "openai") for Agent vertices.' }),
    IsOptional(),
    IsString(),
    __metadata("design:type", Object)
], CostEstimateVertexDTO.prototype, "llmVendor", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Estimated input token count, BIGINT-safe stringified.' }),
    IsOptional(),
    IsString(),
    __metadata("design:type", Object)
], CostEstimateVertexDTO.prototype, "inputTokens", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Estimated output token count, BIGINT-safe stringified.' }),
    IsOptional(),
    IsString(),
    __metadata("design:type", Object)
], CostEstimateVertexDTO.prototype, "outputTokens", void 0);
__decorate([
    ApiPropertyOptional({ nullable: true }),
    IsOptional(),
    __metadata("design:type", Object)
], CostEstimateVertexDTO.prototype, "agentExpectedIterations", void 0);
__decorate([
    ApiPropertyOptional({ nullable: true }),
    IsOptional(),
    __metadata("design:type", Object)
], CostEstimateVertexDTO.prototype, "agentMaxIterations", void 0);
__decorate([
    ApiPropertyOptional({ nullable: true }),
    IsOptional(),
    __metadata("design:type", Object)
], CostEstimateVertexDTO.prototype, "loopIterationsUsed", void 0);
__decorate([
    ApiPropertyOptional({ nullable: true, enum: ['override', 'sample', 'default'] }),
    IsOptional(),
    IsString(),
    __metadata("design:type", Object)
], CostEstimateVertexDTO.prototype, "loopIterationsSource", void 0);
__decorate([
    ApiPropertyOptional({ nullable: true }),
    IsOptional(),
    IsString(),
    __metadata("design:type", Object)
], CostEstimateVertexDTO.prototype, "cacheableInputTokens", void 0);
__decorate([
    ApiPropertyOptional({ nullable: true }),
    IsOptional(),
    IsString(),
    __metadata("design:type", Object)
], CostEstimateVertexDTO.prototype, "freshInputTokens", void 0);
export class CostEstimateTotalsDTO {
    lowUsd;
    expectedUsd;
    highUsd;
}
__decorate([
    ApiProperty(),
    IsString(),
    Matches(/^\d+(\.\d+)?$/, { message: 'lowUsd must be a non-negative decimal string (e.g. "0.01")' }),
    __metadata("design:type", String)
], CostEstimateTotalsDTO.prototype, "lowUsd", void 0);
__decorate([
    ApiProperty(),
    IsString(),
    Matches(/^\d+(\.\d+)?$/, { message: 'expectedUsd must be a non-negative decimal string (e.g. "0.02")' }),
    __metadata("design:type", String)
], CostEstimateTotalsDTO.prototype, "expectedUsd", void 0);
__decorate([
    ApiProperty(),
    IsString(),
    Matches(/^\d+(\.\d+)?$/, { message: 'highUsd must be a non-negative decimal string (e.g. "0.03")' }),
    __metadata("design:type", String)
], CostEstimateTotalsDTO.prototype, "highUsd", void 0);
export class CostEstimateResponseDTO {
    perVertex;
    total;
    warnings;
}
__decorate([
    ApiProperty({ type: [CostEstimateVertexDTO] }),
    IsArray(),
    ValidateNested({ each: true }),
    Type(() => CostEstimateVertexDTO),
    __metadata("design:type", Array)
], CostEstimateResponseDTO.prototype, "perVertex", void 0);
__decorate([
    ApiProperty({ type: CostEstimateTotalsDTO }),
    ValidateNested(),
    Type(() => CostEstimateTotalsDTO),
    __metadata("design:type", CostEstimateTotalsDTO)
], CostEstimateResponseDTO.prototype, "total", void 0);
__decorate([
    ApiProperty({ type: [String] }),
    IsArray(),
    IsString({ each: true }),
    __metadata("design:type", Array)
], CostEstimateResponseDTO.prototype, "warnings", void 0);
export class CostEstimateSampleSizesDTO {
    sampleSizesByVertexId;
    sourcedFromRunId;
    sampleArrayLengthsByLoopVertexId;
}
__decorate([
    ApiProperty({ type: 'object', additionalProperties: { type: 'number' } }),
    IsObject(),
    __metadata("design:type", Object)
], CostEstimateSampleSizesDTO.prototype, "sampleSizesByVertexId", void 0);
__decorate([
    ApiProperty({ nullable: true }),
    IsOptional(),
    IsString(),
    __metadata("design:type", Object)
], CostEstimateSampleSizesDTO.prototype, "sourcedFromRunId", void 0);
__decorate([
    ApiProperty({ type: 'object', additionalProperties: { type: 'number' } }),
    IsObject(),
    __metadata("design:type", Object)
], CostEstimateSampleSizesDTO.prototype, "sampleArrayLengthsByLoopVertexId", void 0);
