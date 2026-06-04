import { ApiProperty } from '@nestjs/swagger';
import { Column, Entity, Index } from 'typeorm';
import { PrimaryUuidV7Column } from '../shared/decorators/index.js';

export type PlatformEventLogRedactionStatus = 'redacted' | 'unredacted_safe' | 'dropped';

@Entity('platform_event_logs')
@Index('idx_pel_occurred_at', ['occurredAt'])
@Index('idx_pel_event_name_occurred_at', ['eventName', 'occurredAt'])
@Index('idx_pel_org_occurred_at', ['organizationId', 'occurredAt'])
@Index('idx_pel_actor_occurred_at', ['actorUserId', 'occurredAt'])
export class PlatformEventLog {
  @ApiProperty({ description: 'Stable UUID for the event-log entry.', type: String, format: 'uuid' })
  @PrimaryUuidV7Column()
  id!: string;

  @ApiProperty({ description: 'When the originating event occurred (UTC).', type: String, format: 'date-time' })
  @Column({ type: 'timestamptz' })
  occurredAt!: Date;

  @ApiProperty({ description: 'Dotted event name from KFEventEmitterV2 (e.g. "flow.created", "run.completed").', type: String })
  @Column({ type: 'varchar', length: 128 })
  eventName!: string;

  @ApiProperty({ description: 'Organization the event relates to. Null for platform-level events.', type: String, format: 'uuid', nullable: true })
  @Column({ type: 'uuid', nullable: true })
  organizationId!: string | null;

  @ApiProperty({ description: 'User who took the action. Null for system-initiated events.', type: String, format: 'uuid', nullable: true })
  @Column({ type: 'uuid', nullable: true })
  actorUserId!: string | null;

  @ApiProperty({ description: 'Redacted event payload.', type: Object })
  @Column({ type: 'jsonb' })
  payload!: Record<string, unknown>;

  @ApiProperty({ description: 'Redaction provenance for this row.', enum: ['redacted', 'unredacted_safe', 'dropped'] })
  @Column({ type: 'varchar', length: 16, default: 'redacted' })
  redactionStatus!: PlatformEventLogRedactionStatus;

  @ApiProperty({ description: 'FK to impersonation_sessions.id when this event was emitted during impersonation.', type: String, format: 'uuid', nullable: true })
  @Index('idx_pel_impersonation_session')
  @Column({ type: 'uuid', nullable: true })
  impersonationSessionId!: string | null;
}
