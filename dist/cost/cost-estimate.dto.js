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
exports.CostEstimateSampleSizesDTO = exports.CostEstimateResponseDTO = exports.CostEstimateTotalsDTO = exports.CostEstimateVertexDTO = exports.CostEstimateRequestDTO = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
class CostEstimateRequestDTO {
    flowData;
    sampleSizesByVertexId;
    iterationsByLoopVertexId;
    expectedIterationsByAgentVertexId;
}
exports.CostEstimateRequestDTO = CostEstimateRequestDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Inline flow graph being estimated. Same shape as Flow.data.', type: 'object', additionalProperties: true }),
    (0, class_validator_1.IsObject)(),
    __metadata("design:type", Object)
], CostEstimateRequestDTO.prototype, "flowData", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Resolved char-size sample per vertex id.', type: 'object', additionalProperties: { type: 'number' } }),
    (0, class_validator_1.IsObject)(),
    __metadata("design:type", Object)
], CostEstimateRequestDTO.prototype, "sampleSizesByVertexId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ type: 'object', additionalProperties: { type: 'number' } }),
    (0, class_validator_1.IsObject)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], CostEstimateRequestDTO.prototype, "iterationsByLoopVertexId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ type: 'object', additionalProperties: { type: 'number' } }),
    (0, class_validator_1.IsObject)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], CostEstimateRequestDTO.prototype, "expectedIterationsByAgentVertexId", void 0);
class CostEstimateVertexDTO {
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
exports.CostEstimateVertexDTO = CostEstimateVertexDTO;
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CostEstimateVertexDTO.prototype, "vertexId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CostEstimateVertexDTO.prototype, "componentName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'numeric(12,6)-stringified low USD' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CostEstimateVertexDTO.prototype, "lowUsd", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'numeric(12,6)-stringified expected USD' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CostEstimateVertexDTO.prototype, "expectedUsd", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'numeric(12,6)-stringified high USD' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CostEstimateVertexDTO.prototype, "highUsd", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ nullable: true }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", Object)
], CostEstimateVertexDTO.prototype, "resolvedModelId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CostEstimateVertexDTO.prototype, "notes", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'LLM vendor slug (e.g., "anthropic", "openai") for Agent vertices.' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", Object)
], CostEstimateVertexDTO.prototype, "llmVendor", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Estimated input token count, BIGINT-safe stringified.' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", Object)
], CostEstimateVertexDTO.prototype, "inputTokens", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Estimated output token count, BIGINT-safe stringified.' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", Object)
], CostEstimateVertexDTO.prototype, "outputTokens", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ nullable: true }),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], CostEstimateVertexDTO.prototype, "agentExpectedIterations", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ nullable: true }),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], CostEstimateVertexDTO.prototype, "agentMaxIterations", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ nullable: true }),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], CostEstimateVertexDTO.prototype, "loopIterationsUsed", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ nullable: true, enum: ['override', 'sample', 'default'] }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", Object)
], CostEstimateVertexDTO.prototype, "loopIterationsSource", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ nullable: true }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", Object)
], CostEstimateVertexDTO.prototype, "cacheableInputTokens", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ nullable: true }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", Object)
], CostEstimateVertexDTO.prototype, "freshInputTokens", void 0);
class CostEstimateTotalsDTO {
    lowUsd;
    expectedUsd;
    highUsd;
}
exports.CostEstimateTotalsDTO = CostEstimateTotalsDTO;
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CostEstimateTotalsDTO.prototype, "lowUsd", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CostEstimateTotalsDTO.prototype, "expectedUsd", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CostEstimateTotalsDTO.prototype, "highUsd", void 0);
class CostEstimateResponseDTO {
    perVertex;
    total;
    warnings;
}
exports.CostEstimateResponseDTO = CostEstimateResponseDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ type: [CostEstimateVertexDTO] }),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => CostEstimateVertexDTO),
    __metadata("design:type", Array)
], CostEstimateResponseDTO.prototype, "perVertex", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: CostEstimateTotalsDTO }),
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => CostEstimateTotalsDTO),
    __metadata("design:type", CostEstimateTotalsDTO)
], CostEstimateResponseDTO.prototype, "total", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: [String] }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.IsString)({ each: true }),
    __metadata("design:type", Array)
], CostEstimateResponseDTO.prototype, "warnings", void 0);
class CostEstimateSampleSizesDTO {
    sampleSizesByVertexId;
    sourcedFromRunId;
    sampleArrayLengthsByLoopVertexId;
}
exports.CostEstimateSampleSizesDTO = CostEstimateSampleSizesDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ type: 'object', additionalProperties: { type: 'number' } }),
    (0, class_validator_1.IsObject)(),
    __metadata("design:type", Object)
], CostEstimateSampleSizesDTO.prototype, "sampleSizesByVertexId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ nullable: true }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", Object)
], CostEstimateSampleSizesDTO.prototype, "sourcedFromRunId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: 'object', additionalProperties: { type: 'number' } }),
    (0, class_validator_1.IsObject)(),
    __metadata("design:type", Object)
], CostEstimateSampleSizesDTO.prototype, "sampleArrayLengthsByLoopVertexId", void 0);
