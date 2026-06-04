import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  Check,
  Column,
  CreateDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  Relation,
} from 'typeorm';
import { Organization } from '../auth/organization.entity.js';
import { User } from '../auth/user.entity.js';
import {
  AlertKindENUM,
  AlertSeverityENUM,
  AlertSourceENUM,
} from './alert.enum.js';
import { PrimaryUuidV7Column } from '../shared/decorators/index.js';
import { StandardFields } from '../shared/models/standardField.entity.js';

/**
 * Persistent alert primitive — one row per distinct surfaced incident.
 *
 * See `meta/docs/superpowers/specs/2026-05-08-alert-entity-design.md` for the
 * full producer/consumer contract. The DB-level CHECK constraints encode the
 * ack-vs-resolve distinction (§3.4) and recovery-link invariants.
 */
// NOTE (bug #13): there was a `kind IN ('RUN_RECOVERED','AUTH_RECOVERED') OR
// "resolvedAt" IS NULL OR "severity" = 'CRITICAL'` CHECK here. It was
// fundamentally wrong — Postgres CHECK runs on UPDATE as well as INSERT, so it
// blocked the legitimate flow where the recovery handler sets resolvedAt on the
// existing (non-recovery, non-CRITICAL) incident row. The active read model
// across alerts.service / alertsQuery / alertsRetention all rely on a resolved
// incident having resolvedAt set, so the constraint contradicted itself. The
// INSERT-side intent (no resolved-on-insert) is already maintained by app code
// in `insertFresh` and `insertRecoveryAndResolveIncident`, both of which hard-
// code `resolvedAt: null` on the INSERT.
// SYNC with AlertKindENUM (shared-dto-23): the 'RUN_RECOVERED'/'AUTH_RECOVERED'
// literals below are raw SQL — Postgres @Check() constraints cannot reference TS
// enum values, so if AlertKindENUM.RUN_RECOVERED / AUTH_RECOVERED are ever
// renamed, this CHECK string AND a migration to recreate the constraint must be
// updated manually or the constraint silently drifts.
@Check(
  // Only recovery kinds carry the back-pointer; forward incidents don't link.
  `"relatedAlertId" IS NULL OR "kind" IN ('RUN_RECOVERED','AUTH_RECOVERED')`,
)
@Check(
  // If acked, we know who acked. (System-auto-ack would relax this.)
  `"ackAt" IS NULL OR "ackBy" IS NOT NULL`,
)
@Index('IDX_alerts_org_createdAt', ['organizationId', 'createdAt'])
@Index('IDX_alerts_sourceId', ['sourceId'])
@Entity('alerts')
export class Alert {
  @ApiProperty({
    description: 'Stable UUID for this alert.',
    example: '8d3b1f2a-9b1c-4f3e-8d6e-1c2a3b4c5d6e',
    type: String,
    format: 'uuid',
  })
  @PrimaryUuidV7Column()
  alertId!: string;

  @ApiProperty({
    description: 'Owning organization id (tenant boundary).',
    example: '11111111-1111-1111-1111-111111111111',
    type: String,
    format: 'uuid',
  })
  @Column({ type: 'uuid', nullable: false })
  organizationId!: string;

  @ApiProperty({ description: 'Owning organization (relation).', type: () => Organization })
  @ManyToOne(() => Organization, { nullable: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'organizationId', referencedColumnName: 'organizationId' })
  organization!: Relation<Organization>;

  @ApiProperty({
    enum: AlertKindENUM,
    enumName: 'AlertKindENUM',
    description: 'Kind of alert (producer-defined).',
    example: AlertKindENUM.RUN_FAILED,
  })
  @Column({ type: 'enum', enum: AlertKindENUM, enumName: 'alerts_kind_enum', nullable: false })
  kind!: AlertKindENUM;

  @ApiProperty({
    enum: AlertSeverityENUM,
    enumName: 'AlertSeverityENUM',
    description: 'Severity bucket.',
    example: AlertSeverityENUM.ERROR,
  })
  @Column({ type: 'enum', enum: AlertSeverityENUM, enumName: 'alerts_severity_enum', nullable: false })
  severity!: AlertSeverityENUM;

  @ApiProperty({
    description: 'Short human summary (max 200 chars).',
    example: 'Flow "Slack Welcome" failed',
    type: String,
  })
  @Column({ type: 'text', nullable: false })
  title!: string;

  @ApiPropertyOptional({
    description: 'Longer human-readable description; null for kinds whose copy lives in impact/title.',
    example: 'TimeoutError: upstream took >30s',
    type: String,
    nullable: true,
  })
  @Column({ type: 'text', nullable: true })
  body!: string | null;

  @ApiProperty({
    enum: AlertSourceENUM,
    enumName: 'AlertSourceENUM',
    description: 'Logical source kind for sourceId.',
    example: AlertSourceENUM.FLOW,
  })
  @Column({ type: 'enum', enum: AlertSourceENUM, enumName: 'alerts_source_enum', nullable: false })
  source!: AlertSourceENUM;

  @ApiPropertyOptional({
    description: 'Identifier whose type is implied by `source` (flowId, flowRunId, userId, vendor, etc.). Stored as text to allow non-UUID future identities.',
    example: '6f2c7e1a-7b1d-4e1d-9f2e-2a8b1c4d6e10',
    type: String,
    nullable: true,
  })
  @Column({ type: 'text', nullable: true })
  sourceId!: string | null;

  @ApiProperty({
    description: 'Free-form per-producer payload (count, runsAffected, errorType, ...).',
    example: { count: 1, runsAffected: 1, errorType: 'TIMEOUT' },
    type: 'object',
    additionalProperties: true,
  })
  @Column({ type: 'jsonb', nullable: false, default: () => `'{}'` })
  impact!: Record<string, unknown>;

  @ApiPropertyOptional({
    description: 'User id that acknowledged this alert; null when unacked.',
    example: null,
    type: String,
    format: 'uuid',
    nullable: true,
  })
  @Column({ type: 'uuid', nullable: true })
  ackBy!: string | null;

  @ApiPropertyOptional({ description: 'User that acknowledged (relation); null when unacked.', type: () => User, nullable: true })
  @ManyToOne(() => User, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'ackBy', referencedColumnName: 'userId' })
  ackByUser!: Relation<User> | null;

  @ApiPropertyOptional({
    description: 'When the alert was acknowledged; null when unacked.',
    example: null,
    type: String,
    format: 'date-time',
    nullable: true,
  })
  @Column({ type: 'timestamptz', nullable: true })
  ackAt!: Date | null;

  @ApiPropertyOptional({
    description: 'When the underlying incident was resolved (auto via recovery alert, or manual for CRITICAL).',
    example: null,
    type: String,
    format: 'date-time',
    nullable: true,
  })
  @Column({ type: 'timestamptz', nullable: true })
  resolvedAt!: Date | null;

  @ApiPropertyOptional({
    description: 'For recovery alerts: id of the original incident this recovers. Null for forward incidents.',
    example: null,
    type: String,
    format: 'uuid',
    nullable: true,
  })
  @Column({ type: 'uuid', nullable: true })
  relatedAlertId!: string | null;

  @ApiPropertyOptional({ description: 'Original incident this alert recovers (relation); only set on RUN_RECOVERED/AUTH_RECOVERED.', type: () => Alert, nullable: true })
  @ManyToOne(() => Alert, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'relatedAlertId', referencedColumnName: 'alertId' })
  relatedAlert!: Relation<Alert> | null;

  @ApiProperty({
    description: 'When the alert was created (insert) or first observed (merged rows keep their original createdAt).',
    example: '2026-05-09T12:00:00.000Z',
    type: String,
    format: 'date-time',
  })
  @CreateDateColumn({ type: 'timestamptz', name: 'createdAt' })
  createdAt!: Date;

  @ApiProperty({ description: 'Standard audit fields (createdDate, updatedDate, modifiedByUser).', type: () => StandardFields })
  @Column(() => StandardFields, { prefix: false })
  standardFields!: StandardFields;
}
