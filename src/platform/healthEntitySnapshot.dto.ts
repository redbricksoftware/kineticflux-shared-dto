// shared-dto/src/platform/healthEntitySnapshot.dto.ts
import { ApiProperty } from '@nestjs/swagger';
import type { HealthStatus } from './platformHealthTransition.entity.js';

export type HealthEntityKind = 'service' | 'store';

export class HealthEntitySnapshotDTO {
  @ApiProperty({ description: 'Stable entity id, e.g. "postgres-primary".', type: String })
  id!: string;

  @ApiProperty({ description: 'Logical grouping.', enum: ['service', 'store'] })
  kind!: HealthEntityKind;

  @ApiProperty({ description: 'Human-readable name for UI.', type: String })
  displayName!: string;

  @ApiProperty({ description: 'Current status.', enum: ['up', 'down', 'unknown'] })
  status!: HealthStatus;

  @ApiProperty({ description: 'When this entity was last probed (UTC). Null if never.', type: String, format: 'date-time', nullable: true })
  lastCheckAt!: string | null;

  @ApiProperty({ description: 'When this entity last flipped status (UTC). Null if never.', type: String, format: 'date-time', nullable: true })
  lastTransitionAt!: string | null;

  @ApiProperty({ description: 'Truncated error summary (≤200 chars). Only set when status=down.', type: String, nullable: true })
  errorSummary!: string | null;

  @ApiProperty({ description: 'Runtime detail object (e.g., {workersAlive:3}). Not persisted; may be empty.', type: Object })
  detail!: Record<string, unknown>;
}
