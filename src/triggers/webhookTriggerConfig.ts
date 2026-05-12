import { SignatureStrategyENUM } from '../shared/enums/trigger.enum';

/**
 * Shape stored in `Trigger.config` (jsonb) when `kind === WEBHOOK`. Future
 * trigger kinds (SCHEDULE, QUEUE, MANUAL) will define their own config shapes
 * and discriminate on `Trigger.kind`.
 *
 * Phase 2 (ADP) extensions: `vendor === 'adp'` and an optional `eventTypes`
 * field for ADP event-type filtering will piggyback on this same JSON column.
 */
export interface WebhookTriggerConfig {
  /** Verification strategy used for incoming requests. */
  signatureStrategy: SignatureStrategyENUM;
  /**
   * HTTP header that carries the signature value. Defaults to
   * `X-Kf-Signature` for HMAC_SHA256; `X-Adp-Signature` for ADP_SHARED_SECRET.
   */
  signatureHeader: string;
  /**
   * HTTP header that carries the request timestamp used for replay
   * protection. `null` disables the timestamp check entirely. Defaults to
   * `X-Kf-Timestamp` for HMAC_SHA256.
   */
  timestampHeader: string | null;
  /** Replay window, in seconds. Default 300 (5 minutes). */
  replayWindowSeconds: number;
  /** Per-trigger body size cap in bytes. Default 1_048_576 (1 MB). */
  maxBodyBytes: number;
  /**
   * Vendor tag used to pick the trigger class on the runner side and to
   * scope vendor-specific config (e.g. `eventTypes` for `vendor === 'adp'`).
   * `'generic'` for the generic WebhookTrigger.
   */
  vendor: 'generic' | 'adp' | string;
  /**
   * Phase-2 ADP-specific filter. Friendly event-type labels (e.g. 'New Hire').
   * Ignored when `vendor !== 'adp'`. Defined here so the entity stays a single
   * column regardless of vendor.
   */
  eventTypes?: string[];
  /**
   * If true, the webhook ingress captures the parsed JSON body into the
   * resulting FlowRun.inputs (already true in Phase 1); separate flag will be
   * added in Phase 3 for storing the raw body in WebhookDelivery for replay.
   * Phase 1 default: false (only `bodyHash` lands in the audit row).
   */
  captureBody?: boolean;
}

export const DEFAULT_WEBHOOK_TRIGGER_CONFIG: WebhookTriggerConfig = {
  // Default mode is API_KEY: simpler bearer-token auth, no body signing,
  // no timestamp replay window. The HMAC_SHA256 mode is opt-in via the
  // canvas's "Require signed body" advanced toggle, which flips the
  // strategy + header + timestampHeader on save (see TriggerSyncService).
  signatureStrategy: SignatureStrategyENUM.API_KEY,
  signatureHeader: 'X-Api-Key',
  timestampHeader: null,
  replayWindowSeconds: 300,
  maxBodyBytes: 1_048_576,
  vendor: 'generic',
  captureBody: false,
};
