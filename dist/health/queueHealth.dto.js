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
exports.QueueHealthEventDTO = exports.QueueHealthSnapshotDTO = exports.RecentFailureRowDTO = exports.WorkerRowDTO = exports.WorkerCurrentJobDTO = exports.QueueDepthDTO = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
class QueueDepthDTO {
    name;
    wait;
    active;
    delayed;
    failed;
    completedLastHour;
    completedLastHourCappedAt500;
}
exports.QueueDepthDTO = QueueDepthDTO;
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsIn)(['runs-default', 'runs-high', 'runs-low']),
    __metadata("design:type", String)
], QueueDepthDTO.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], QueueDepthDTO.prototype, "wait", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], QueueDepthDTO.prototype, "active", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], QueueDepthDTO.prototype, "delayed", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], QueueDepthDTO.prototype, "failed", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], QueueDepthDTO.prototype, "completedLastHour", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], QueueDepthDTO.prototype, "completedLastHourCappedAt500", void 0);
class WorkerCurrentJobDTO {
    flowRunId;
    flowName;
    runningForMs;
}
exports.WorkerCurrentJobDTO = WorkerCurrentJobDTO;
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], WorkerCurrentJobDTO.prototype, "flowRunId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], WorkerCurrentJobDTO.prototype, "flowName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], WorkerCurrentJobDTO.prototype, "runningForMs", void 0);
class WorkerRowDTO {
    workerId;
    queue;
    version;
    startedAt;
    state;
    currentJob;
}
exports.WorkerRowDTO = WorkerRowDTO;
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], WorkerRowDTO.prototype, "workerId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ nullable: true }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", Object)
], WorkerRowDTO.prototype, "queue", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], WorkerRowDTO.prototype, "version", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], WorkerRowDTO.prototype, "startedAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], WorkerRowDTO.prototype, "state", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: WorkerCurrentJobDTO, nullable: true }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => WorkerCurrentJobDTO),
    __metadata("design:type", Object)
], WorkerRowDTO.prototype, "currentJob", void 0);
class RecentFailureRowDTO {
    flowRunId;
    orgName;
    flowName;
    errorClass;
    failedAt;
}
exports.RecentFailureRowDTO = RecentFailureRowDTO;
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], RecentFailureRowDTO.prototype, "flowRunId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], RecentFailureRowDTO.prototype, "orgName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], RecentFailureRowDTO.prototype, "flowName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ nullable: true }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", Object)
], RecentFailureRowDTO.prototype, "errorClass", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], RecentFailureRowDTO.prototype, "failedAt", void 0);
class QueueHealthSnapshotDTO {
    queues;
    workers;
    wedgedCount;
    recentFailures;
    generatedAt;
}
exports.QueueHealthSnapshotDTO = QueueHealthSnapshotDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ type: [QueueDepthDTO] }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => QueueDepthDTO),
    __metadata("design:type", Array)
], QueueHealthSnapshotDTO.prototype, "queues", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: [WorkerRowDTO] }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => WorkerRowDTO),
    __metadata("design:type", Array)
], QueueHealthSnapshotDTO.prototype, "workers", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], QueueHealthSnapshotDTO.prototype, "wedgedCount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: [RecentFailureRowDTO] }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => RecentFailureRowDTO),
    __metadata("design:type", Array)
], QueueHealthSnapshotDTO.prototype, "recentFailures", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], QueueHealthSnapshotDTO.prototype, "generatedAt", void 0);
class QueueHealthEventDTO {
    type;
    at;
    snapshot;
    worker;
    queueDelta;
    wedgedDelta;
}
exports.QueueHealthEventDTO = QueueHealthEventDTO;
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], QueueHealthEventDTO.prototype, "type", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], QueueHealthEventDTO.prototype, "at", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: QueueHealthSnapshotDTO, required: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => QueueHealthSnapshotDTO),
    __metadata("design:type", QueueHealthSnapshotDTO)
], QueueHealthEventDTO.prototype, "snapshot", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: WorkerRowDTO, required: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => WorkerRowDTO),
    __metadata("design:type", WorkerRowDTO)
], QueueHealthEventDTO.prototype, "worker", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsObject)(),
    __metadata("design:type", Object)
], QueueHealthEventDTO.prototype, "queueDelta", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ required: false }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsObject)(),
    __metadata("design:type", Object)
], QueueHealthEventDTO.prototype, "wedgedDelta", void 0);
