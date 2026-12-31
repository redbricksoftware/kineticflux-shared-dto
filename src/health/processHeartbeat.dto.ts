import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsInt, IsOptional, IsString } from 'class-validator';

/**
 * Process-level heartbeat payload: the reaper writes one of these into `kf:health:reaper:${id}` in HEALTH_REDIS_URL every
 * 10s with a 30s TTL. Consumed by svc System Health (ReaperProbe). Workers register in the database instead
 * (`runner_v1.workers`).
 *
 * Owned by shared-dto so both runner (producer) and svc (consumer) reference
 * one source of truth, which prevents wire-shape drift (cf. artifact POST bug #48).
 */
export class ProcessHeartbeatPayload {
  @ApiProperty() @IsString() startedAt!: string;
  @ApiProperty() @IsString() version!: string;
  @ApiProperty() @IsInt() pid!: number;
  @ApiPropertyOptional({ description: 'Stable friendly runner instance name, e.g. "brave-amber-otter". Optional — older runners omit it.' })
  @IsOptional()
  @IsString()
  instance?: string;
}
