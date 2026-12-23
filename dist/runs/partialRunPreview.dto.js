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
import { IsNotEmpty, IsString } from 'class-validator';
export class PartialRunPreviewRequestDTO {
    targetVertexId;
}
__decorate([
    ApiProperty({
        description: 'Vertex id to preview the partial-run reuse plan for',
        example: 'http-request-1',
        type: String,
    }),
    IsString(),
    IsNotEmpty(),
    __metadata("design:type", String)
], PartialRunPreviewRequestDTO.prototype, "targetVertexId", void 0);
export class PartialRunPreviewResponseDTO {
    reusable;
    mustReExecute;
    lastRunAt;
    needsMaskedOutputs;
}
__decorate([
    ApiProperty({
        type: [String],
        description: 'Vertex IDs whose outputs can be reused from prior runs (config-hash match)',
        example: ['fetch-user-1', 'transform-1'],
    }),
    __metadata("design:type", Array)
], PartialRunPreviewResponseDTO.prototype, "reusable", void 0);
__decorate([
    ApiProperty({
        type: [String],
        description: 'Vertex IDs that must re-execute because their config changed or no prior run exists',
        example: ['http-request-1'],
    }),
    __metadata("design:type", Array)
], PartialRunPreviewResponseDTO.prototype, "mustReExecute", void 0);
__decorate([
    ApiPropertyOptional({
        type: String,
        format: 'date-time',
        description: 'enqueuedAt of the most recent run that contributed cached outputs; absent if no prior run is reusable',
        example: '2026-05-09T12:00:00.000Z',
    }),
    __metadata("design:type", String)
], PartialRunPreviewResponseDTO.prototype, "lastRunAt", void 0);
__decorate([
    ApiPropertyOptional({
        type: [String],
        description: 'Steps whose saved output has a secret taken out, although a step that would run needs it. Not empty: a run that reuses outputs is refused with PARTIAL_RUN_NEEDS_MASKED_OUTPUT.',
        example: [],
    }),
    __metadata("design:type", Array)
], PartialRunPreviewResponseDTO.prototype, "needsMaskedOutputs", void 0);
