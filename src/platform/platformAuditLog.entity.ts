import { ApiProperty } from '@nestjs/swagger';
import { Column, CreateDateColumn, Entity, Index } from 'typeorm';
import { PrimaryUuidV7Column } from '../shared/decorators/index.js';

export type PlatformAuditActorRole = 'PLATFORM_ADMIN' | 'SUPER_ADMIN' | 'ORG_ADMIN';

@Entity('platform_audit_logs')
@Index('idx_platform_audit_created_at', ['createdAt'])
@Index('idx_platform_audit_actor', ['actorUserId', 'createdAt'])
@Index('idx_platform_audit_target_org', ['targetOrgId', 'createdAt'])
export class PlatformAuditLog {
  @ApiProperty({ description: 'Stable UUID for the audit-log entry.', type: String, format: 'uuid' })
  @PrimaryUuidV7Column()
  id!: string;

  @ApiProperty({ description: 'When the entry was written (UTC).', type: String, format: 'date-time' })
  @CreateDateColumn({ type: 'timestamptz' })
  createdAt!: Date;

  @ApiProperty({ description: 'User who took the action.', type: String, format: 'uuid' })
  @Column({ type: 'uuid' })
  actorUserId!: string;

  @ApiProperty({ description: 'Platform-level role the actor was using at the time.', enum: ['PLATFORM_ADMIN', 'SUPER_ADMIN', 'ORG_ADMIN'] })
  @Column({ type: 'varchar', length: 32 })
  actorRole!: PlatformAuditActorRole;

  @ApiProperty({ description: 'Dotted-action identifier (e.g. "platform.externalOrgId.updated").', type: String })
  @Column({ type: 'varchar', length: 128 })
  action!: string;

  @ApiProperty({ description: 'Organization the action targeted, if any.', type: String, format: 'uuid', nullable: true })
  @Column({ type: 'uuid', nullable: true })
  targetOrgId!: string | null;

  @ApiProperty({ description: 'Resource type targeted, if any (e.g. "flow", "run", "organization").', type: String, nullable: true })
  @Column({ type: 'varchar', length: 32, nullable: true })
  targetResourceType!: string | null;

  @ApiProperty({ description: 'Resource id targeted, if any.', type: String, nullable: true })
  @Column({ type: 'varchar', length: 128, nullable: true })
  targetResourceId!: string | null;

  @ApiProperty({ description: 'Structured metadata captured at write time.', type: 'object', additionalProperties: true, nullable: true })
  @Column({ type: 'jsonb', nullable: true })
  metadata!: Record<string, unknown> | null;

  // shared-dto-16 (decision, 2026-06-04): impersonationSessionId is INTENTIONALLY
  // visible — `platform_audit_logs` is a PLATFORM-ADMIN-only surface (gated by
  // PlatformAdminGuard, never serialized to org-facing APIs), and surfacing the
  // impersonation session is the whole point of this audit trail: impersonation
  // transparency for platform auditors. No @Exclude / @ApiHideProperty by design.
  @ApiProperty({ description: 'FK to impersonation_sessions.id when this audit row was written during impersonation.', type: String, format: 'uuid', nullable: true })
  @Index('idx_platform_audit_impersonation_session')
  @Column({ type: 'uuid', nullable: true })
  impersonationSessionId!: string | null;
}
