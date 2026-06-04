// shared-dto/src/platform/platformHealthTransition.entity.ts
import { ApiProperty } from '@nestjs/swagger';
import { Check, Column, CreateDateColumn, Entity, Index } from 'typeorm';
import { PrimaryUuidV7Column } from '../shared/decorators/index.js';

export type HealthStatus = 'up' | 'down' | 'unknown';

// N2: columns are camelCase to match the rest of the schema (this table was the
// lone snake_case outlier). CHECK predicates quote the camelCase identifiers.
@Entity('platform_health_transitions')
@Index('idx_health_transition_at', ['atTs'])
@Index('idx_health_transition_entity_at', ['entityId', 'atTs'])
@Check(`"fromStatus" IN ('up','down','unknown')`)
@Check(`"toStatus" IN ('up','down')`)
export class PlatformHealthTransition {
  @ApiProperty({ description: 'Stable UUID for the transition row.', type: String, format: 'uuid' })
  @PrimaryUuidV7Column()
  id!: string;

  @ApiProperty({ description: 'Health entity identifier (e.g., "postgres-primary").', type: String })
  @Column({ type: 'varchar', length: 64 })
  entityId!: string;

  @ApiProperty({ description: 'Prior status.', enum: ['up', 'down', 'unknown'] })
  @Column({ type: 'varchar', length: 16 })
  fromStatus!: HealthStatus;

  @ApiProperty({ description: 'New status.', enum: ['up', 'down'] })
  @Column({ type: 'varchar', length: 16 })
  toStatus!: 'up' | 'down';

  @ApiProperty({ description: 'When the transition occurred (UTC).', type: String, format: 'date-time' })
  @Column({ type: 'timestamptz' })
  atTs!: Date;

  @ApiProperty({ description: 'Error summary (truncated 200 chars) — only set when toStatus=down.', type: String, nullable: true })
  @Column({ type: 'varchar', length: 200, nullable: true })
  errorSummary!: string | null;

  @ApiProperty({ description: 'Row insertion timestamp.', type: String, format: 'date-time' })
  @CreateDateColumn({ type: 'timestamptz' })
  createdAt!: Date;
}
