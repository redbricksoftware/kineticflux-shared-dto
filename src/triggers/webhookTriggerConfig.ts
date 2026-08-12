import { SessionKeyStrategyENUM } from '../shared/enums/conversation.enum.js';
import { SignatureStrategyENUM } from '../shared/enums/trigger.enum.js';

/**
 * Shape stored in `Trigger.config` (jsonb) when `kind === WEBHOOK`. Future
 * trigger kinds (SCHEDULE, QUEUE, MANUAL) will define their own config shapes
 * and discriminate on `Trigger.kind`.
 *
 * Phase 2 (ADP) extensions: `vendor === 'adp'` and an optional `eventTypes`
 * field for ADP event-type filtering will piggyback on this same JSON column.
 *
 * RELATIONSHIP TO `WebhookTriggerConfigDTO` (triggers/triggerCreate.dto.ts):
 * this interface is the **fully-resolved, persisted** shape — every field is
 * required because svc materialises it by spreading `DEFAULT_WEBHOOK_TRIGGER_CONFIG`
 * before storing (see svc TriggerSyncService). The DTO is the **request** shape
 * where every field is optional (create/patch semantics). They are intentionally
 * NOT aliased (`type WebhookTriggerConfig = WebhookTriggerConfigDTO`) — doing so
 * would erase the required-ness that svc's `Pick<WebhookTriggerConfig, ...>` and
 * exhaustive-default code relies on. The only true gap (the DTO not validating
 * `eventTypes`) has been closed by adding `@IsArray() @IsString({ each: true })`
 * to the DTO; keep the two shapes in sync field-for-field when either changes.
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
  /**
   * Originating component id for connector-specific webhook triggers
   * (e.g. `slack_events_trigger`). Lets ingress controllers distinguish
   * connector triggers from the generic WebhookTrigger. Absent on generic
   * webhook triggers.
   */
  componentId?: string;
  /**
   * Chat-trigger session scoping (`slack.slack_chat_trigger`). Absent on every
   * non-chat trigger; absent ALSO means "the schema default", THREAD, which is
   * what the runner's config schema declares and what the ingress falls back
   * to — so a chat trigger saved without an explicit choice behaves correctly.
   *
   * Until v0.0.301 this key had no home in either shape, which is why the chat
   * trigger could not be provisioned end-to-end: the global
   * `whitelist`+`forbidNonWhitelisted` ValidationPipe stripped/400'd it on the
   * trigger CRUD path, and svc's flow-graph sync never copied it either. The
   * runner trigger separately carried no `webhookSignature` flag, so no Trigger
   * row was provisioned to hold it. All three are closed together.
   */
  sessionKeyStrategy?: SessionKeyStrategyENUM;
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
