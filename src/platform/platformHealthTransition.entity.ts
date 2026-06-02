// shared-dto/src/platform/platformHealthTransition.entity.ts
import { ApiProperty } from '@nestjs/swagger';
import { Check, Column, CreateDateColumn, Entity, Index } from 'typeorm';
import { PrimaryUuidV7Column } from '../shared/decorators/index.js';

export type HealthStatus = 'up' | 'down' | 'unknown';

@Entity('platform_health_transitions')
@Index('idx_health_transition_at', ['atTs'])
@Index('idx_health_transition_entity_at', ['entityId', 'atTs'])
@Check(`from_status IN ('up','down','unknown')`)
@Check(`to_status IN ('up','down')`)
export class PlatformHealthTransition {
  @ApiProperty({ description: 'Stable UUID for the transition row.', type: String, format: 'uuid' })
  @PrimaryUuidV7Column()
  id: string;

  @ApiProperty({ description: 'Health entity identifier (e.g., "postgres-primary").', type: String })
  @Column({ type: 'varchar', length: 64, name: 'entity_id' })
  entityId: string;

  @ApiProperty({ description: 'Prior status.', enum: ['up', 'down', 'unknown'] })
  @Column({ type: 'varchar', length: 16, name: 'from_status' })
  fromStatus: HealthStatus;

  @ApiProperty({ description: 'New status.', enum: ['up', 'down'] })
  @Column({ type: 'varchar', length: 16, name: 'to_status' })
  toStatus: 'up' | 'down';

  @ApiProperty({ description: 'When the transition occurred (UTC).', type: String, format: 'date-time' })
  @Column({ type: 'timestamptz', name: 'at_ts' })
  atTs: Date;

  @ApiProperty({ description: 'Error summary (truncated 200 chars) — only set when to_status=down.', type: String, nullable: true })
  @Column({ type: 'varchar', length: 200, name: 'error_summary', nullable: true })
  errorSummary: string | null;

  @ApiProperty({ description: 'Row insertion timestamp.', type: String, format: 'date-time' })
  @CreateDateColumn({ type: 'timestamptz', name: 'created_at' })
  createdAt: Date;
}
