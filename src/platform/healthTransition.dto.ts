// shared-dto/src/platform/healthTransition.dto.ts
import { ApiProperty } from '@nestjs/swagger';
import type { HealthStatus } from './platformHealthTransition.entity.js';

export class HealthTransitionDTO {
  @ApiProperty({ type: String, format: 'uuid' }) id!: string;
  @ApiProperty({ type: String }) entityId!: string;
  @ApiProperty({ enum: ['up', 'down', 'unknown'] }) fromStatus!: HealthStatus;
  @ApiProperty({ enum: ['up', 'down'] }) toStatus!: 'up' | 'down';
  @ApiProperty({ type: String, format: 'date-time' }) atTs!: string;
  @ApiProperty({ type: String, nullable: true }) errorSummary!: string | null;
}
