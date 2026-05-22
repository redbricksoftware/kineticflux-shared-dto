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
exports.RunDTO = void 0;
const swagger_1 = require("@nestjs/swagger");
const enums_1 = require("../shared/enums");
class RunDTO {
    id;
    testCaseId;
    testCaseSnapshot;
    kind;
    triggeredByUserId;
    status;
    totalCells;
    completedCells;
    passedCells;
    failedCells;
    erroredCells;
    totalCostUsd;
    startedAt;
    completedAt;
    createdAt;
}
exports.RunDTO = RunDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ format: 'uuid' }),
    __metadata("design:type", String)
], RunDTO.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ format: 'uuid' }),
    __metadata("design:type", String)
], RunDTO.prototype, "testCaseId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: 'object', additionalProperties: true }),
    __metadata("design:type", Object)
], RunDTO.prototype, "testCaseSnapshot", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: enums_1.EvalRunKindENUM }),
    __metadata("design:type", String)
], RunDTO.prototype, "kind", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ nullable: true }),
    __metadata("design:type", Object)
], RunDTO.prototype, "triggeredByUserId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: enums_1.EvalRunStatusENUM }),
    __metadata("design:type", String)
], RunDTO.prototype, "status", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], RunDTO.prototype, "totalCells", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], RunDTO.prototype, "completedCells", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], RunDTO.prototype, "passedCells", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], RunDTO.prototype, "failedCells", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], RunDTO.prototype, "erroredCells", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], RunDTO.prototype, "totalCostUsd", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: String, format: 'date-time', nullable: true }),
    __metadata("design:type", Object)
], RunDTO.prototype, "startedAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: String, format: 'date-time', nullable: true }),
    __metadata("design:type", Object)
], RunDTO.prototype, "completedAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: String, format: 'date-time' }),
    __metadata("design:type", String)
], RunDTO.prototype, "createdAt", void 0);
