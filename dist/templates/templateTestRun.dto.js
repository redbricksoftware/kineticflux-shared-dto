var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { ApiProperty } from '@nestjs/swagger';
import { IsUUID, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { GraphPayloadDTO } from './graphPayload.dto.js';
import { MaxJsonSize } from '../shared/validators/maxJsonSize.validator.js';
export class TestRunRequestDTO {
    templateId;
    graph;
}
__decorate([
    ApiProperty(),
    IsUUID(),
    __metadata("design:type", String)
], TestRunRequestDTO.prototype, "templateId", void 0);
__decorate([
    ApiProperty({ type: () => GraphPayloadDTO }),
    ValidateNested(),
    Type(() => GraphPayloadDTO),
    MaxJsonSize(2 * 1024 * 1024),
    __metadata("design:type", GraphPayloadDTO)
], TestRunRequestDTO.prototype, "graph", void 0);
export class TestRunResponseDTO {
    runId;
    ephemeralFlowId;
}
__decorate([
    ApiProperty(),
    __metadata("design:type", String)
], TestRunResponseDTO.prototype, "runId", void 0);
__decorate([
    ApiProperty(),
    __metadata("design:type", String)
], TestRunResponseDTO.prototype, "ephemeralFlowId", void 0);
