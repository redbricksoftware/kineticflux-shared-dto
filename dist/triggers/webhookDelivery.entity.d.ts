import { Relation } from 'typeorm';
import { Organization } from '../auth/organization.entity.js';
import { Flow } from '../runs/flow.entity.js';
import { FlowRun } from '../runs/flowRun.entity.js';
import { WebhookDeliveryResultENUM } from '../shared/enums/trigger.enum.js';
import { WebhookDirectionENUM } from '../shared/enums/webhookDirection.enum.js';
import { Trigger } from './trigger.entity.js';
/**
 * Append-only audit row for every webhook ingress hit — accept OR reject.
 * Pruned by retention cron (Phase 3); Phase 1 just writes them.
 *
 * `bodyHash` (sha256 of raw bytes) is captured by default. The actual body
 * lands in the resulting `FlowRun.inputs` only when the trigger config sets
 * `captureBody: true`, so by default no PII passes through this table.
 */
export declare class WebhookDelivery {
    webhookDeliveryId: string;
    /**
     * Nullable to support the `NOT_FOUND` reject-path: when the URL params
     * resolve to no trigger row, the org isn't known and we'd otherwise have to
     * invent a phantom UUID that would fail the FK to `organizations`.
     */
    organizationId: string | null;
    organization: Relation<Organization> | null;
    /**
     * Nullable to support the `NOT_FOUND` reject-path: when the URL params
     * resolve to no row, we still want a delivery record but cannot reference
     * a non-existent trigger.
     */
    triggerId: string | null;
    trigger: Relation<Trigger> | null;
    flowId: string | null;
    flow: Relation<Flow> | null;
    /** Set on ACCEPTED rows; null on every reject path. */
    flowRunId: string | null;
    flowRun: Relation<FlowRun> | null;
    result: WebhookDeliveryResultENUM;
    receivedAt: Date;
    sourceIp: string | null;
    userAgent: string | null;
    /** SHA-256 hex of the raw request body — for forensic dedupe, not the body itself. */
    bodyHash: string | null;
    /**
     * Signature header value as received. Keep it for forensic comparison; the
     * service-layer logger redacts it before logging. Never the secret.
     */
    sigHeader: string | null;
    /** HTTP status code returned to the caller. */
    status: number;
    latencyMs: number | null;
    /** Capped to 500 chars by the service before insert. */
    errorMessage: string | null;
    direction: WebhookDirectionENUM;
    /**
     * Whether the sender proved who it is, or its event started a run. Anybody can cause a
     * row without it, so those are only counted for the author of the flow. (svc-999-01)
     */
    verified: boolean;
    /** What the event is, in the words of the vendor: one short line. Null when unknown. */
    eventType: string | null;
    /** The id that the vendor gives the event, the same each time it is sent. Only of an accepted event. (svc-1007-01) */
    vendorEventId: string | null;
}
