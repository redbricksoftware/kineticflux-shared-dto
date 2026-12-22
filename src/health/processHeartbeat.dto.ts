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
  @ApiProperty() @IsString() startedAt!: string;
  @ApiProperty() @IsString() version!: string;
  @ApiProperty() @IsInt() pid!: number;
  /**
   * Name of the BullMQ queue this worker process consumes
   * (`runs-default` | `runs-high` | `runs-low`).
   * Added 2026-05-23 for the Queue & Worker Health surface.
   */
  @ApiProperty() @IsString() @IsIn(RUN_QUEUE_NAMES) queue!: string;
  @ApiPropertyOptional({ description: 'Stable friendly runner instance name, e.g. "brave-amber-otter". Optional — older runners omit it.' })
  @IsOptional()
  @IsString()
  instance?: string;
}
