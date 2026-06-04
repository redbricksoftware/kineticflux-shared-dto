import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Column, Entity, Index } from 'typeorm';
import { PrimaryUuidV7Column } from '../shared/decorators/index.js';

export type ImpersonationEndReason = 'user' | 'idle' | 'hard_cap' | 'revoked';

@Entity('impersonation_sessions')
// Partial unique index — at most one active session per admin at any time.
// Implemented as a raw partial UNIQUE INDEX in the migration; the class-level
// @Index is just the TypeORM metadata hint for migration generation tooling.
@Index('idx_imp_session_admin_active', ['adminUserId'], { where: '"endedAt" IS NULL' })
@Index('idx_imp_session_admin_started', ['adminUserId', 'startedAt'])
@Index('idx_imp_session_target_org_started', ['targetOrgId', 'startedAt'])
// L17: backs the "impersonations OF this user, over time" compliance/audit query.
@Index('idx_imp_session_target_started', ['targetUserId', 'startedAt'])
export class ImpersonationSession {
  @ApiProperty({ description: 'Stable UUID for the impersonation session.', type: String, format: 'uuid' })
  @PrimaryUuidV7Column()
  id!: string;

  @ApiProperty({ description: 'Platform admin who initiated the session.', type: String, format: 'uuid' })
  @Column({ type: 'uuid' })
  adminUserId!: string;

  @ApiProperty({ description: 'User being impersonated.', type: String, format: 'uuid' })
  @Column({ type: 'uuid' })
  targetUserId!: string;

  @ApiProperty({ description: 'Organization context of the impersonation.', type: String, format: 'uuid' })
  @Column({ type: 'uuid' })
  targetOrgId!: string;

  // shared-dto-15: varchar(500) mirrors the documented 10-500 char contract at
  // the DB layer (the 10-char floor stays in the svc ImpersonationSessionCreateDTO).
  // svc needs a migration: ALTER TABLE impersonation_sessions ALTER COLUMN "reason"
  // TYPE varchar(500) (no existing rows exceed 500 — svc DTO already capped them).
  @ApiProperty({ description: 'Free-form reason captured at session start (10-500 chars).', type: String, maxLength: 500 })
  @Column({ type: 'varchar', length: 500 })
  reason!: string;

  @ApiProperty({ description: 'When the session started.', type: String, format: 'date-time' })
  @Column({ type: 'timestamptz' })
  startedAt!: Date;

  @ApiProperty({ description: 'When the session expires absent further activity.', type: String, format: 'date-time' })
  @Column({ type: 'timestamptz' })
  expiresAt!: Date;

  @ApiProperty({ description: 'Last request activity timestamp; used by the sweeper to detect idle sessions.', type: String, format: 'date-time' })
  @Column({ type: 'timestamptz' })
  lastActivityAt!: Date;

  @ApiPropertyOptional({ description: 'When the session ended (NULL while active).', type: String, format: 'date-time', nullable: true })
  @Column({ type: 'timestamptz', nullable: true })
  endedAt!: Date | null;

  @ApiPropertyOptional({ description: "Why the session ended: 'user' | 'idle' | 'hard_cap' | 'revoked'.", type: String, nullable: true })
  @Column({ type: 'varchar', length: 16, nullable: true })
  endReason!: ImpersonationEndReason | null;
}
