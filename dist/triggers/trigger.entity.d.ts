import { Relation } from 'typeorm';
import { Organization } from '../auth/organization.entity.js';
import { Flow } from '../runs/flow.entity.js';
import { SecretRef } from '../secrets/secretRef.entity.js';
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
export declare class Trigger {
    triggerId: string;
    organizationId: string;
    organization: Relation<Organization>;
    flowId: string;
    flow: Relation<Flow>;
    /** The in-flow vertex this trigger materializes (matches `node.id` in `Flow.data`). */
    vertexId: string;
    kind: TriggerKindENUM;
    /** Human-friendly label for the trigger; optional, free-form. */
    name: string | null;
    enabled: boolean;
    disabledReason?: TriggerDisabledReasonENUM | null;
    /**
     * Kind-specific configuration. For `kind === WEBHOOK`, see
     * `WebhookTriggerConfig`. The shape is intentionally not constrained at the
     * DB layer; class-validator on the create/update DTO handles input shaping.
     */
    config: Record<string, unknown>;
    /**
     * Reference to the SecretRef that holds the signing secret plaintext in
     * Vault. Null when the strategy is `NONE`. The plaintext never lands in
     * Postgres — only the SecretRef pointer.
     */
    signingSecretRefId: string | null;
    signingSecretRef: Relation<SecretRef> | null;
    /**
     * Reference to the SecretRef that holds the polling API key plaintext in
     * Vault. Null when the trigger has no polling credential — newly created
     * webhook triggers get one alongside the signing secret; existing pre-feature
     * rows have null until rotated. Plaintext never lands in Postgres.
     */
    pollingSecretRefId: string | null;
    pollingSecretRef: Relation<SecretRef> | null;
    /**
     * Last time a request hit this trigger and was accepted. Used by the
     * editor to display "last triggered <relative-time> ago"; not load-bearing
     * for any execution decision.
     */
    lastTriggeredAt: Date | null;
    /**
     * For kind === SCHEDULE only: the next instant this trigger is due to fire (UTC).
     * The scheduler claims a fire by advancing this value inside the claim transaction
     * — the advance IS the per-fire lease (exactly-once). Null for non-SCHEDULE triggers.
     */
    nextFireAt: Date | null;
    standardFields: StandardFields;
}
