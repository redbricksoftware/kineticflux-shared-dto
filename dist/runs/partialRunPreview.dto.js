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
exports.PartialRunPreviewResponseDTO = exports.PartialRunPreviewRequestDTO = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
class PartialRunPreviewRequestDTO {
    targetVertexId;
}
exports.PartialRunPreviewRequestDTO = PartialRunPreviewRequestDTO;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Vertex id to preview the partial-run reuse plan for',
        example: 'http-request-1',
        type: String,
    }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], PartialRunPreviewRequestDTO.prototype, "targetVertexId", void 0);
class PartialRunPreviewResponseDTO {
    reusable;
    mustReExecute;
    lastRunAt;
}
exports.PartialRunPreviewResponseDTO = PartialRunPreviewResponseDTO;
__decorate([
    (0, swagger_1.ApiProperty)({
        type: [String],
        description: 'Vertex IDs whose outputs can be reused from prior runs (config-hash match)',
        example: ['fetch-user-1', 'transform-1'],
    }),
    __metadata("design:type", Array)
], PartialRunPreviewResponseDTO.prototype, "reusable", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        type: [String],
        description: 'Vertex IDs that must re-execute because their config changed or no prior run exists',
        example: ['http-request-1'],
    }),
    __metadata("design:type", Array)
], PartialRunPreviewResponseDTO.prototype, "mustReExecute", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        type: String,
        format: 'date-time',
        description: 'enqueuedAt of the most recent run that contributed cached outputs; absent if no prior run is reusable',
        example: '2026-05-09T12:00:00.000Z',
    }),
    __metadata("design:type", String)
], PartialRunPreviewResponseDTO.prototype, "lastRunAt", void 0);
