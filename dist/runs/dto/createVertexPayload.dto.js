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
exports.CreateVertexPayloadDTO = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const maxJsonSize_validator_1 = require("../../shared/validators/maxJsonSize.validator");
class CreateVertexPayloadDTO {
    vertexId;
    iterationIndex;
    inputPayload;
    outputPayload;
}
exports.CreateVertexPayloadDTO = CreateVertexPayloadDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Author-assigned vertex ID from flow DAG', example: 'slack-post-1' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreateVertexPayloadDTO.prototype, "vertexId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Loop iteration index (0 for non-loop vertices)', example: 0, default: 0 }),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], CreateVertexPayloadDTO.prototype, "iterationIndex", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Resolved inputs passed to component.build(), post-Layer-3 redaction', type: Object }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsObject)(),
    (0, maxJsonSize_validator_1.MaxJsonSize)(512 * 1024),
    __metadata("design:type", Object)
], CreateVertexPayloadDTO.prototype, "inputPayload", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Outputs returned by component.build(), post-stripHandleOutputs', type: Object }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsObject)(),
    (0, maxJsonSize_validator_1.MaxJsonSize)(512 * 1024),
    __metadata("design:type", Object)
], CreateVertexPayloadDTO.prototype, "outputPayload", void 0);
