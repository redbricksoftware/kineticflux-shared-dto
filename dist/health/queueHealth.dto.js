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
import { IsArray, IsBoolean, IsIn, IsInt, IsObject, IsOptional, IsString, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
export class QueueDepthDTO {
    name;
    wait;
    active;
    delayed;
    failed;
    completedLastHour;
    completedLastHourCappedAt500;
}
__decorate([
    ApiProperty(),
    IsString(),
    IsIn(['runs-default', 'runs-high', 'runs-low']),
    __metadata("design:type", String)
], QueueDepthDTO.prototype, "name", void 0);
__decorate([
    ApiProperty(),
    IsInt(),
    __metadata("design:type", Number)
], QueueDepthDTO.prototype, "wait", void 0);
__decorate([
    ApiProperty(),
    IsInt(),
    __metadata("design:type", Number)
], QueueDepthDTO.prototype, "active", void 0);
__decorate([
    ApiProperty(),
    IsInt(),
    __metadata("design:type", Number)
], QueueDepthDTO.prototype, "delayed", void 0);
__decorate([
    ApiProperty(),
    IsInt(),
    __metadata("design:type", Number)
], QueueDepthDTO.prototype, "failed", void 0);
__decorate([
    ApiProperty(),
    IsInt(),
    __metadata("design:type", Number)
], QueueDepthDTO.prototype, "completedLastHour", void 0);
__decorate([
    ApiProperty(),
    IsBoolean(),
    __metadata("design:type", Boolean)
], QueueDepthDTO.prototype, "completedLastHourCappedAt500", void 0);
export class WorkerCurrentJobDTO {
    flowRunId;
    flowName;
    runningForMs;
}
__decorate([
    ApiProperty(),
    IsString(),
    __metadata("design:type", String)
], WorkerCurrentJobDTO.prototype, "flowRunId", void 0);
__decorate([
    ApiProperty(),
    IsString(),
    __metadata("design:type", String)
], WorkerCurrentJobDTO.prototype, "flowName", void 0);
__decorate([
    ApiProperty(),
    IsInt(),
    __metadata("design:type", Number)
], WorkerCurrentJobDTO.prototype, "runningForMs", void 0);
export class WorkerRowDTO {
    workerId;
    queue;
    version;
    startedAt;
    state;
    currentJob;
}
__decorate([
    ApiProperty(),
    IsString(),
    __metadata("design:type", String)
], WorkerRowDTO.prototype, "workerId", void 0);
__decorate([
    ApiProperty({ nullable: true }),
    IsOptional(),
    IsString(),
    __metadata("design:type", Object)
], WorkerRowDTO.prototype, "queue", void 0);
__decorate([
    ApiProperty(),
    IsString(),
    __metadata("design:type", String)
], WorkerRowDTO.prototype, "version", void 0);
__decorate([
    ApiProperty(),
    IsString(),
    __metadata("design:type", String)
], WorkerRowDTO.prototype, "startedAt", void 0);
__decorate([
    ApiProperty(),
    IsString(),
    __metadata("design:type", String)
], WorkerRowDTO.prototype, "state", void 0);
__decorate([
    ApiProperty({ type: WorkerCurrentJobDTO, nullable: true }),
    IsOptional(),
    ValidateNested(),
    Type(() => WorkerCurrentJobDTO),
    __metadata("design:type", Object)
], WorkerRowDTO.prototype, "currentJob", void 0);
export class RecentFailureRowDTO {
    flowRunId;
    orgName;
    flowName;
    errorClass;
    failedAt;
}
__decorate([
    ApiProperty(),
    IsString(),
    __metadata("design:type", String)
], RecentFailureRowDTO.prototype, "flowRunId", void 0);
__decorate([
    ApiProperty(),
    IsString(),
    __metadata("design:type", String)
], RecentFailureRowDTO.prototype, "orgName", void 0);
__decorate([
    ApiProperty(),
    IsString(),
    __metadata("design:type", String)
], RecentFailureRowDTO.prototype, "flowName", void 0);
__decorate([
    ApiProperty({ nullable: true }),
    IsOptional(),
    IsString(),
    __metadata("design:type", Object)
], RecentFailureRowDTO.prototype, "errorClass", void 0);
__decorate([
    ApiProperty(),
    IsString(),
    __metadata("design:type", String)
], RecentFailureRowDTO.prototype, "failedAt", void 0);
export class QueueHealthSnapshotDTO {
    queues;
    workers;
    wedgedCount;
    recentFailures;
    generatedAt;
}
__decorate([
    ApiProperty({ type: [QueueDepthDTO] }),
    IsArray(),
    ValidateNested({ each: true }),
    Type(() => QueueDepthDTO),
    __metadata("design:type", Array)
], QueueHealthSnapshotDTO.prototype, "queues", void 0);
__decorate([
    ApiProperty({ type: [WorkerRowDTO] }),
    IsArray(),
    ValidateNested({ each: true }),
    Type(() => WorkerRowDTO),
    __metadata("design:type", Array)
], QueueHealthSnapshotDTO.prototype, "workers", void 0);
__decorate([
    ApiProperty(),
    IsInt(),
    __metadata("design:type", Number)
], QueueHealthSnapshotDTO.prototype, "wedgedCount", void 0);
__decorate([
    ApiProperty({ type: [RecentFailureRowDTO] }),
    IsArray(),
    ValidateNested({ each: true }),
    Type(() => RecentFailureRowDTO),
    __metadata("design:type", Array)
], QueueHealthSnapshotDTO.prototype, "recentFailures", void 0);
__decorate([
    ApiProperty(),
    IsString(),
    __metadata("design:type", String)
], QueueHealthSnapshotDTO.prototype, "generatedAt", void 0);
export class QueueHealthEventDTO {
    type;
    at;
    snapshot;
    worker;
    queueDelta;
    wedgedDelta;
}
__decorate([
    ApiProperty(),
    IsString(),
    __metadata("design:type", String)
], QueueHealthEventDTO.prototype, "type", void 0);
__decorate([
    ApiProperty(),
    IsString(),
    __metadata("design:type", String)
], QueueHealthEventDTO.prototype, "at", void 0);
__decorate([
    ApiProperty({ type: QueueHealthSnapshotDTO, required: false }),
    IsOptional(),
    ValidateNested(),
    Type(() => QueueHealthSnapshotDTO),
    __metadata("design:type", QueueHealthSnapshotDTO)
], QueueHealthEventDTO.prototype, "snapshot", void 0);
__decorate([
    ApiProperty({ type: WorkerRowDTO, required: false }),
    IsOptional(),
    ValidateNested(),
    Type(() => WorkerRowDTO),
    __metadata("design:type", WorkerRowDTO)
], QueueHealthEventDTO.prototype, "worker", void 0);
__decorate([
    ApiProperty({ required: false }),
    IsOptional(),
    IsObject(),
    __metadata("design:type", Object)
], QueueHealthEventDTO.prototype, "queueDelta", void 0);
__decorate([
    ApiProperty({ required: false }),
    IsOptional(),
    IsObject(),
    __metadata("design:type", Object)
], QueueHealthEventDTO.prototype, "wedgedDelta", void 0);
