import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  Relation,
  Unique,
} from 'typeorm';
import { Organization } from '../auth/organization.entity.js';
import { Flow } from '../runs/flow.entity.js';
import { SecretRef } from '../secrets/secretRef.entity.js';
import { PrimaryUuidV7Column } from '../shared/decorators/index.js';
import { TriggerDisabledReasonENUM, TriggerKindENUM } from '../shared/enums/trigger.enum.js';
import { StandardFields } from '../shared/models/standardField.entity.js';

/**
 * A Trigger initiates a flow run from outside the executor. Each row maps
 * 1:1 to a trigger vertex inside `Flow.data.nodes`. A flow may have N triggers
 * (e.g. two webhook triggers, each with its own URL/secret).
 *
 * Single-Table-Inheritance via `kind`: Phase 1 only persists `WEBHOOK` rows,
 * but the discriminator is in place so SCHEDULE / QUEUE / MANUAL drop in later
 * without a schema change.
 *
 * Per-vertex uniqueness — exactly one Trigger row per `(flowId, vertexId)`.
 * Enforced both for editor sanity (drop a trigger, you get a row; delete the
 * vertex, the row goes away) and to make the webhook-ingress lookup an
 * uncontested index hit.
 */
@Unique('UQ_triggers_flow_vertex', ['flowId', 'vertexId'])
@Index('IX_triggers_flow', ['flowId'])
@Index('IX_triggers_org_kind', ['organizationId', 'kind'])
@Entity('triggers')
export class Trigger {
  @ApiProperty({
    description: 'Primary key — UUID for this Trigger row.',
    example: '7e2c4a30-7b9c-4f8a-9c1e-1234567890ab',
    type: String,
    format: 'uuid',
  })
  @PrimaryUuidV7Column()
  triggerId!: string;

  @ApiProperty({
    description: 'Owning organization id (tenant scope).',
    example: '11111111-1111-1111-1111-111111111111',
    type: String,
    format: 'uuid',
  })
  // No standalone @Index here: the composite IX_triggers_org_kind
  // (organizationId, kind) covers org-only lookups via its leftmost prefix.
  @Column({ type: 'uuid', nullable: false })
  organizationId!: string;

  @ManyToOne(() => Organization, { nullable: false })
  @JoinColumn({ name: 'organizationId', referencedColumnName: 'organizationId' })
  organization!: Relation<Organization>;

  @ApiProperty({
    description: 'Owning flow id; deletes cascade.',
    example: '22222222-2222-2222-2222-222222222222',
    type: String,
    format: 'uuid',
  })
  @Column({ type: 'uuid', nullable: false })
  flowId!: string;

  @ManyToOne(() => Flow, { nullable: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'flowId', referencedColumnName: 'flowId' })
  flow!: Relation<Flow>;

  /** The in-flow vertex this trigger materializes (matches `node.id` in `Flow.data`). */
  @ApiProperty({
    description: 'The in-flow vertex this trigger materializes (matches `node.id` in `Flow.data`).',
    example: 'node-webhook-1',
    type: String,
  })
  @Column({ type: 'text', nullable: false })
  vertexId!: string;

  @ApiProperty({
    description: 'Discriminator for trigger kind; only WEBHOOK is persisted in Phase 1.',
    enum: TriggerKindENUM,
    enumName: 'TriggerKindENUM',
  })
  // enumName pinned to the InitialSchema baseline (TypeORM's auto-generated
  // `triggers_kind_enum`) — explicit so the type name is deterministic and won't
  // drift if TriggerKindENUM is later reused on another entity. Zero schema delta.
  @Column({ type: 'enum', enum: TriggerKindENUM, nullable: false, enumName: 'triggers_kind_enum' })
  kind!: TriggerKindENUM;

  /** Human-friendly label for the trigger; optional, free-form. */
  @ApiPropertyOptional({
    description: 'Human-friendly label for the trigger; optional, free-form.',
    example: 'Stripe charge.succeeded',
    type: String,
    nullable: true,
  })
  @Column({ type: 'text', nullable: true })
  name!: string | null;

  @ApiProperty({
    description: 'Whether the trigger is currently active. Disabled triggers reject ingress with 410.',
    example: true,
    type: Boolean,
  })
  @Column({ type: 'boolean', nullable: false, default: true })
  enabled!: boolean;

  @ApiPropertyOptional({
    description:
      'Why the product switched the trigger off: VERTEX_REMOVED when its step was removed from the flow, FLOW_DELETED when the flow was deleted. It switches the trigger on again when the step or the flow is back. Null while the trigger is enabled, and when a person switched it off.',
    enum: TriggerDisabledReasonENUM,
    enumName: 'TriggerDisabledReasonENUM',
    nullable: true,
    example: null,
  })
  @Column({ type: 'enum', enum: TriggerDisabledReasonENUM, enumName: 'trigger_disabled_reason_enum', nullable: true })
  disabledReason?: TriggerDisabledReasonENUM | null;

  /**
   * Kind-specific configuration. For `kind === WEBHOOK`, see
   * `WebhookTriggerConfig`. The shape is intentionally not constrained at the
   * DB layer; class-validator on the create/update DTO handles input shaping.
   */
  @ApiProperty({
    description:
      'Kind-specific configuration. For `kind === WEBHOOK`, see `WebhookTriggerConfig`. The shape is not constrained at the DB layer.',
    type: 'object',
    additionalProperties: true,
  })
  @Column({ type: 'jsonb', nullable: false, default: () => `'{}'` })
  config!: Record<string, unknown>;

  /**
   * Reference to the SecretRef that holds the signing secret plaintext in
   * Vault. Null when the strategy is `NONE`. The plaintext never lands in
   * Postgres — only the SecretRef pointer.
   */
  @ApiPropertyOptional({
    description:
      'Reference to the SecretRef that holds the signing secret plaintext. Null when strategy is NONE. Plaintext never lands in Postgres.',
    example: '33333333-3333-3333-3333-333333333333',
    type: String,
    format: 'uuid',
    nullable: true,
  })
  // M2: index the RESTRICT FK to secret_refs (delete-check on secret rotation/removal).
  @Index()
  @Column({ type: 'uuid', nullable: true })
  signingSecretRefId!: string | null;

  @ManyToOne(() => SecretRef, { nullable: true, onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'signingSecretRefId', referencedColumnName: 'secretRefId' })
  signingSecretRef!: Relation<SecretRef> | null;

  /**
   * Reference to the SecretRef that holds the polling API key plaintext in
   * Vault. Null when the trigger has no polling credential — newly created
   * webhook triggers get one alongside the signing secret; existing pre-feature
   * rows have null until rotated. Plaintext never lands in Postgres.
   */
  @ApiPropertyOptional({
    description:
      'Reference to the SecretRef that holds the polling API key plaintext. Null when the trigger has no polling credential — newly created webhook triggers get one alongside the signing secret; existing pre-feature rows have null until rotated. Plaintext never lands in Postgres.',
    example: '7c2a8e1f-9b3d-4e5f-8a1c-2d3e4f5a6b7c',
    type: String,
    format: 'uuid',
    nullable: true,
  })
  // M2: index the SET NULL FK to secret_refs (set-null sweep on secret removal).
  @Index()
  @Column({ type: 'uuid', nullable: true })
  pollingSecretRefId!: string | null;

  @ApiPropertyOptional({
    description: 'Polling SecretRef relation; null when the trigger has no polling credential.',
    type: () => SecretRef,
    nullable: true,
  })
  @ManyToOne(() => SecretRef, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'pollingSecretRefId', referencedColumnName: 'secretRefId' })
  pollingSecretRef!: Relation<SecretRef> | null;

  /**
   * Last time a request hit this trigger and was accepted. Used by the
   * editor to display "last triggered <relative-time> ago"; not load-bearing
   * for any execution decision.
   */
  @ApiPropertyOptional({
    description:
      'Last time a request hit this trigger and was accepted. Used by the editor to display "last triggered ... ago".',
    type: String,
    format: 'date-time',
    nullable: true,
  })
  @Column({ type: 'timestamptz', nullable: true })
  lastTriggeredAt!: Date | null;

  /**
   * For kind === SCHEDULE only: the next instant this trigger is due to fire (UTC).
   * The scheduler claims a fire by advancing this value inside the claim transaction
   * — the advance IS the per-fire lease (exactly-once). Null for non-SCHEDULE triggers.
   */
  @ApiPropertyOptional({ description: 'Next scheduled fire time (UTC); SCHEDULE triggers only. Null otherwise.', type: String, format: 'date-time', nullable: true })
  @Column({ type: 'timestamptz', nullable: true })
  nextFireAt!: Date | null;

  @Column(() => StandardFields, { prefix: false })
  standardFields!: StandardFields;
}
