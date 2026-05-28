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
exports.RunSnapshotDto = exports.RunSnapshotActorContextDto = exports.RunSnapshotFlowDto = exports.RunSnapshotFlowRunDto = void 0;
const swagger_1 = require("@nestjs/swagger");
class RunSnapshotFlowRunDto {
    flowRunId;
    flowId;
    organizationId;
    inputs;
    timeoutSeconds;
    attempt;
    maxRetries;
}
exports.RunSnapshotFlowRunDto = RunSnapshotFlowRunDto;
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], RunSnapshotFlowRunDto.prototype, "flowRunId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], RunSnapshotFlowRunDto.prototype, "flowId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], RunSnapshotFlowRunDto.prototype, "organizationId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Object)
], RunSnapshotFlowRunDto.prototype, "inputs", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], RunSnapshotFlowRunDto.prototype, "timeoutSeconds", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], RunSnapshotFlowRunDto.prototype, "attempt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], RunSnapshotFlowRunDto.prototype, "maxRetries", void 0);
class RunSnapshotFlowDto {
    flowId;
    name;
    data;
}
exports.RunSnapshotFlowDto = RunSnapshotFlowDto;
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], RunSnapshotFlowDto.prototype, "flowId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], RunSnapshotFlowDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Object)
], RunSnapshotFlowDto.prototype, "data", void 0);
class RunSnapshotActorContextDto {
    userId;
    organizationId;
}
exports.RunSnapshotActorContextDto = RunSnapshotActorContextDto;
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    __metadata("design:type", Object)
], RunSnapshotActorContextDto.prototype, "userId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], RunSnapshotActorContextDto.prototype, "organizationId", void 0);
class RunSnapshotDto {
    flowRun;
    flow;
    actorContext;
    // Serializes to the agent over the wire but is hidden from Swagger to avoid
    // disclosing the resolved-secrets shape in public API docs. Do NOT add @Exclude
    // here — the agent depends on this payload at run time.
    resolvedSecrets;
}
exports.RunSnapshotDto = RunSnapshotDto;
__decorate([
    (0, swagger_1.ApiProperty)({ type: RunSnapshotFlowRunDto }),
    __metadata("design:type", RunSnapshotFlowRunDto)
], RunSnapshotDto.prototype, "flowRun", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: RunSnapshotFlowDto }),
    __metadata("design:type", RunSnapshotFlowDto)
], RunSnapshotDto.prototype, "flow", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: RunSnapshotActorContextDto }),
    __metadata("design:type", RunSnapshotActorContextDto)
], RunSnapshotDto.prototype, "actorContext", void 0);
__decorate([
    (0, swagger_1.ApiHideProperty)(),
    __metadata("design:type", Object)
], RunSnapshotDto.prototype, "resolvedSecrets", void 0);
