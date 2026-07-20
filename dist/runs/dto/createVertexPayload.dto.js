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
import { IsInt, IsNotEmpty, IsObject, IsOptional, IsString, Min, ValidateIf } from 'class-validator';
import { MaxJsonSize } from '../../shared/validators/maxJsonSize.validator.js';
export class CreateVertexPayloadDTO {
    vertexId;
    iterationIndex;
    inputPayload;
    outputPayload;
}
__decorate([
    ApiProperty({ description: 'Author-assigned vertex ID from flow DAG', example: 'slack-post-1' }),
    IsString(),
    IsNotEmpty(),
    __metadata("design:type", String)
], CreateVertexPayloadDTO.prototype, "vertexId", void 0);
__decorate([
    ApiProperty({
        description: 'Loop iteration index; null for non-loop vertices.',
        example: 0,
        nullable: true,
        type: Number,
    }),
    ValidateIf((o) => o.iterationIndex !== null),
    IsInt(),
    Min(0),
    __metadata("design:type", Object)
], CreateVertexPayloadDTO.prototype, "iterationIndex", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Resolved inputs passed to component.build(), post-Layer-3 redaction', type: Object }),
    IsOptional(),
    IsObject(),
    MaxJsonSize(512 * 1024),
    __metadata("design:type", Object)
], CreateVertexPayloadDTO.prototype, "inputPayload", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Outputs returned by component.build(), post-stripHandleOutputs', type: Object }),
    IsOptional(),
    IsObject(),
    MaxJsonSize(512 * 1024),
    __metadata("design:type", Object)
], CreateVertexPayloadDTO.prototype, "outputPayload", void 0);
