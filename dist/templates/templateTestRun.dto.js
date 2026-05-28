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
exports.TestRunResponseDTO = exports.TestRunRequestDTO = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
const graphPayload_dto_1 = require("./graphPayload.dto");
const maxJsonSize_validator_1 = require("../shared/validators/maxJsonSize.validator");
class TestRunRequestDTO {
    templateId;
    graph;
}
exports.TestRunRequestDTO = TestRunRequestDTO;
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], TestRunRequestDTO.prototype, "templateId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: () => graphPayload_dto_1.GraphPayloadDTO }),
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => graphPayload_dto_1.GraphPayloadDTO),
    (0, maxJsonSize_validator_1.MaxJsonSize)(2 * 1024 * 1024),
    __metadata("design:type", graphPayload_dto_1.GraphPayloadDTO)
], TestRunRequestDTO.prototype, "graph", void 0);
class TestRunResponseDTO {
    runId;
    ephemeralFlowId;
}
exports.TestRunResponseDTO = TestRunResponseDTO;
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], TestRunResponseDTO.prototype, "runId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], TestRunResponseDTO.prototype, "ephemeralFlowId", void 0);
