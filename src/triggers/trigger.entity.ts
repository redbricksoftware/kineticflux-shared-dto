import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  Relation,
  Unique,
} from 'typeorm';
import { Organization } from '../auth/organization.entity';
import { Flow } from '../runs/flow.entity';
import { SecretRef } from '../secrets/secretRef.entity';
import { TriggerKindENUM } from '../shared/enums/trigger.enum';
import { StandardFields } from '../shared/models/standardField.entity';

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
  @PrimaryGeneratedColumn('uuid')
  triggerId: string;

  @Index()
  @Column({ type: 'uuid', nullable: false })
  organizationId: string;

  @ManyToOne(() => Organization, { nullable: false })
  @JoinColumn({ name: 'organizationId', referencedColumnName: 'organizationId' })
  organization: Relation<Organization>;

  @Column({ type: 'uuid', nullable: false })
  flowId: string;

  @ManyToOne(() => Flow, { nullable: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'flowId', referencedColumnName: 'flowId' })
  flow: Relation<Flow>;

  /** The in-flow vertex this trigger materializes (matches `node.id` in `Flow.data`). */
  @Column({ type: 'text', nullable: false })
  vertexId: string;

  @Column({ type: 'enum', enum: TriggerKindENUM, nullable: false })
  kind: TriggerKindENUM;

  /** Human-friendly label for the trigger; optional, free-form. */
  @Column({ type: 'text', nullable: true })
  name: string | null;

  @Column({ type: 'boolean', nullable: false, default: true })
  enabled: boolean;

  /**
   * Kind-specific configuration. For `kind === WEBHOOK`, see
   * `WebhookTriggerConfig`. The shape is intentionally not constrained at the
   * DB layer; class-validator on the create/update DTO handles input shaping.
   */
  @Column({ type: 'jsonb', nullable: false, default: () => `'{}'` })
  config: Record<string, unknown>;

  /**
   * Reference to the SecretRef that holds the signing secret plaintext in
   * Vault. Null when the strategy is `NONE`. The plaintext never lands in
   * Postgres — only the SecretRef pointer.
   */
  @Column({ type: 'uuid', nullable: true })
  signingSecretRefId: string | null;

  @ManyToOne(() => SecretRef, { nullable: true, onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'signingSecretRefId', referencedColumnName: 'secretRefId' })
  signingSecretRef: Relation<SecretRef> | null;

  /**
   * Last time a request hit this trigger and was accepted. Used by the
   * editor to display "last triggered <relative-time> ago"; not load-bearing
   * for any execution decision.
   */
  @Column({ type: 'timestamptz', nullable: true })
  lastTriggeredAt: Date | null;

  @Column(() => StandardFields, { prefix: false })
  standardFields: StandardFields;
}
