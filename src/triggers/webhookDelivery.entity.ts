import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  Relation,
} from 'typeorm';
import { Organization } from '../auth/organization.entity';
import { Flow } from '../runs/flow.entity';
import { FlowRun } from '../runs/flowRun.entity';
import { WebhookDeliveryResultENUM } from '../shared/enums/trigger.enum';
import { Trigger } from './trigger.entity';

/**
 * Append-only audit row for every webhook ingress hit — accept OR reject.
 * Pruned by retention cron (Phase 3); Phase 1 just writes them.
 *
 * `bodyHash` (sha256 of raw bytes) is captured by default. The actual body
 * lands in the resulting `FlowRun.inputs` only when the trigger config sets
 * `captureBody: true`, so by default no PII passes through this table.
 */
@Index('IX_webhook_deliveries_trigger_received', ['triggerId', 'receivedAt'])
@Index('IX_webhook_deliveries_received', ['receivedAt'])
@Entity('webhook_deliveries')
export class WebhookDelivery {
  @PrimaryGeneratedColumn('uuid')
  webhookDeliveryId: string;

  /**
   * Nullable to support the `NOT_FOUND` reject-path: when the URL params
   * resolve to no trigger row, the org isn't known and we'd otherwise have to
   * invent a phantom UUID that would fail the FK to `organizations`.
   */
  @Index()
  @Column({ type: 'uuid', nullable: true })
  organizationId: string | null;

  @ManyToOne(() => Organization, { nullable: true })
  @JoinColumn({ name: 'organizationId', referencedColumnName: 'organizationId' })
  organization: Relation<Organization> | null;

  /**
   * Nullable to support the `NOT_FOUND` reject-path: when the URL params
   * resolve to no row, we still want a delivery record but cannot reference
   * a non-existent trigger.
   */
  @Column({ type: 'uuid', nullable: true })
  triggerId: string | null;

  @ManyToOne(() => Trigger, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'triggerId', referencedColumnName: 'triggerId' })
  trigger: Relation<Trigger> | null;

  @Column({ type: 'uuid', nullable: true })
  flowId: string | null;

  @ManyToOne(() => Flow, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'flowId', referencedColumnName: 'flowId' })
  flow: Relation<Flow> | null;

  /** Set on ACCEPTED rows; null on every reject path. */
  @Column({ type: 'uuid', nullable: true })
  flowRunId: string | null;

  @ManyToOne(() => FlowRun, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'flowRunId', referencedColumnName: 'flowRunId' })
  flowRun: Relation<FlowRun> | null;

  @Column({ type: 'enum', enum: WebhookDeliveryResultENUM, nullable: false })
  result: WebhookDeliveryResultENUM;

  @CreateDateColumn({ type: 'timestamptz', name: 'receivedAt' })
  receivedAt: Date;

  @Column({ type: 'text', nullable: true })
  sourceIp: string | null;

  @Column({ type: 'text', nullable: true })
  userAgent: string | null;

  /** SHA-256 hex of the raw request body — for forensic dedupe, not the body itself. */
  @Column({ type: 'text', nullable: true })
  bodyHash: string | null;

  /**
   * Signature header value as received. Keep it for forensic comparison; the
   * service-layer logger redacts it before logging. Never the secret.
   */
  @Column({ type: 'text', nullable: true })
  sigHeader: string | null;

  /** HTTP status code returned to the caller. */
  @Column({ type: 'int', nullable: false })
  status: number;

  @Column({ type: 'int', nullable: true })
  latencyMs: number | null;

  /** Capped to 500 chars by the service before insert. */
  @Column({ type: 'text', nullable: true })
  errorMessage: string | null;
}
