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
import { IsIn, IsInt, IsOptional, IsString } from 'class-validator';
import { RUN_QUEUE_NAMES } from '../shared/enums/flowRun.enum.js';
/**
 * Process-level heartbeat payload — runner workers SETEX one of these into
 * `kf:health:worker:${workerId}` in HEALTH_REDIS_URL every 10s with a 30s TTL.
 * Consumed by svc System Health (RunnerPoolProbe) and svc Queue & Worker
 * Health (LiveWorkersProbe).
 *
 * Owned by shared-dto so both runner (producer) and svc (consumer) reference
 * one source of truth — prevents wire-shape drift (cf. artifact POST bug #48).
 */
export class ProcessHeartbeatPayload {
    startedAt;
    version;
    pid;
    /**
     * Name of the BullMQ queue this worker process consumes
     * (`runs-default` | `runs-high` | `runs-low`).
     * Added 2026-05-23 for the Queue & Worker Health surface.
     */
    queue;
    instance;
}
__decorate([
    ApiProperty(),
    IsString(),
    __metadata("design:type", String)
], ProcessHeartbeatPayload.prototype, "startedAt", void 0);
__decorate([
    ApiProperty(),
    IsString(),
    __metadata("design:type", String)
], ProcessHeartbeatPayload.prototype, "version", void 0);
__decorate([
    ApiProperty(),
    IsInt(),
    __metadata("design:type", Number)
], ProcessHeartbeatPayload.prototype, "pid", void 0);
__decorate([
    ApiProperty(),
    IsString(),
    IsIn(RUN_QUEUE_NAMES),
    __metadata("design:type", String)
], ProcessHeartbeatPayload.prototype, "queue", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Stable friendly runner instance name, e.g. "brave-amber-otter". Optional — older runners omit it.' }),
    IsOptional(),
    IsString(),
    __metadata("design:type", String)
], ProcessHeartbeatPayload.prototype, "instance", void 0);
