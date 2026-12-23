export var TriggerKindENUM;
(function (TriggerKindENUM) {
    TriggerKindENUM["WEBHOOK"] = "WEBHOOK";
    TriggerKindENUM["SCHEDULE"] = "SCHEDULE";
    TriggerKindENUM["QUEUE"] = "QUEUE";
    TriggerKindENUM["MANUAL"] = "MANUAL";
    TriggerKindENUM["POLLING"] = "POLLING";
    /** Long-lived push-model session (Kafka consumer groups); owned by svc's TriggerStreamRuntime, invisible to the poll scheduler. */
    TriggerKindENUM["STREAMING"] = "STREAMING";
})(TriggerKindENUM || (TriggerKindENUM = {}));
/** Why the product switched a trigger off. It may switch it on again when the reason is gone, which it must not do when a person switched it off. */
export var TriggerDisabledReasonENUM;
(function (TriggerDisabledReasonENUM) {
    /** Its step is in neither the published version nor the draft. */
    TriggerDisabledReasonENUM["VERTEX_REMOVED"] = "VERTEX_REMOVED";
    /** The flow is in the bin. */
    TriggerDisabledReasonENUM["FLOW_DELETED"] = "FLOW_DELETED";
})(TriggerDisabledReasonENUM || (TriggerDisabledReasonENUM = {}));
export var SignatureStrategyENUM;
(function (SignatureStrategyENUM) {
    /**
     * Bearer-token style: the trigger's stored secret is sent verbatim in the
     * configured header (default `X-Api-Key`) and constant-time compared. No
     * body signing, no timestamp. Default for new generic webhook triggers.
     */
    SignatureStrategyENUM["API_KEY"] = "API_KEY";
    SignatureStrategyENUM["HMAC_SHA256"] = "HMAC_SHA256";
    SignatureStrategyENUM["ADP_SHARED_SECRET"] = "ADP_SHARED_SECRET";
    SignatureStrategyENUM["NONE"] = "NONE";
    /**
     * Vendor-native webhook signature schemes (connector depth campaign,
     * trigger workstream 2026-08-02). Each names the svc SignatureStrategy
     * implementing that vendor's documented scheme; the value persists inside
     * Trigger.config (jsonb) — additive members only, never repurpose.
     */
    /** Stripe `Stripe-Signature`: t=<ts>,v1=<hex hmacSha256(t + '.' + rawBody)> with replay window. */
    SignatureStrategyENUM["STRIPE_V1"] = "STRIPE_V1";
    /** Shopify `X-Shopify-Hmac-Sha256`: base64 hmacSha256(rawBody). */
    SignatureStrategyENUM["SHOPIFY_HMAC"] = "SHOPIFY_HMAC";
    /** Calendly `Calendly-Webhook-Signature`: t=<ts>,v1=<hex hmac> (Stripe-shaped; own member so the persisted vocabulary stays vendor-truthful even if one parameterized class serves both). */
    SignatureStrategyENUM["CALENDLY_V1"] = "CALENDLY_V1";
    /** Zoom `x-zm-signature`: v0=<hex hmacSha256('v0:' + ts + ':' + rawBody)> with x-zm-request-timestamp. */
    SignatureStrategyENUM["ZOOM_V0"] = "ZOOM_V0";
    /** Airtable `X-Airtable-Content-MAC`: hmac-sha256=<hex hmacSha256(rawBody)> with the stored secret base64-DECODED to bytes before keying — different prefix AND keying than HMAC_SHA256. */
    SignatureStrategyENUM["AIRTABLE_HMAC_SHA256"] = "AIRTABLE_HMAC_SHA256";
    /** monday.com: HS256 JWT in the Authorization header signed with the app Signing Secret (aud/exp/iat claims) — JWT verification, not body HMAC. */
    SignatureStrategyENUM["MONDAY_JWT"] = "MONDAY_JWT";
    /** Generic shape: HMAC-SHA256 of rawBody, base64-encoded, `sha256=` prefix, no timestamp. Used by Typeform (`Typeform-Signature`); shape-named — reusable wire format. */
    SignatureStrategyENUM["HMAC_SHA256_BASE64"] = "HMAC_SHA256_BASE64";
    /** Generic shape: HMAC-SHA256 of rawBody, hex-encoded, NO prefix, no timestamp. Shared by Linear (`Linear-Signature`) and ClickUp (`X-Signature`); shape-named — one strategy, per-vendor signatureHeader override. */
    SignatureStrategyENUM["HMAC_SHA256_HEX"] = "HMAC_SHA256_HEX";
    /**
     * Generic shape: HMAC-**SHA1** of rawBody, hex-encoded, `sha1=` prefix, no
     * timestamp — the legacy `X-Hub-Signature` wire format. Used by Intercom,
     * which signs with the app's client secret and documents SHA-1 as its only
     * scheme. Shape-named, but deliberately SEPARATE from the SHA-256 members so
     * a weaker digest can never be selected by accident: nothing routes here
     * except a vendor whose documentation says SHA-1.
     */
    SignatureStrategyENUM["HMAC_SHA1"] = "HMAC_SHA1";
    /** HubSpot `X-HubSpot-Signature-v3`: base64 hmacSha256('POST' + requestUri + rawBody + timestamp) keyed by the app client secret, with `X-HubSpot-Request-Timestamp` and a 5-minute window. Binds the signature to the ENDPOINT URL, so it cannot be replayed against another trigger. */
    SignatureStrategyENUM["HUBSPOT_V3"] = "HUBSPOT_V3";
})(SignatureStrategyENUM || (SignatureStrategyENUM = {}));
export var WebhookDeliveryResultENUM;
(function (WebhookDeliveryResultENUM) {
    /** Run was enqueued successfully (HTTP 202). */
    WebhookDeliveryResultENUM["ACCEPTED"] = "ACCEPTED";
    /** HMAC / shared-secret signature did not verify (HTTP 401). */
    WebhookDeliveryResultENUM["SIGNATURE_INVALID"] = "SIGNATURE_INVALID";
    /** Timestamp header was outside the configured replay window (HTTP 401). */
    WebhookDeliveryResultENUM["REPLAY_WINDOW_EXPIRED"] = "REPLAY_WINDOW_EXPIRED";
    /** Body exceeded the per-trigger size cap (HTTP 413). */
    WebhookDeliveryResultENUM["PAYLOAD_TOO_LARGE"] = "PAYLOAD_TOO_LARGE";
    /** Trigger row exists but has `enabled = false` (HTTP 410). */
    WebhookDeliveryResultENUM["TRIGGER_DISABLED"] = "TRIGGER_DISABLED";
    /** No matching trigger row for the URL params (HTTP 404). */
    WebhookDeliveryResultENUM["NOT_FOUND"] = "NOT_FOUND";
    /** Body was missing, malformed, or otherwise rejected (HTTP 400). */
    WebhookDeliveryResultENUM["BAD_REQUEST"] = "BAD_REQUEST";
    /** Unexpected server-side error during ingress (HTTP 500). */
    WebhookDeliveryResultENUM["ERROR"] = "ERROR";
    /** The flow this trigger belongs to has been soft-deleted (HTTP 410). */
    WebhookDeliveryResultENUM["FLOW_DELETED"] = "FLOW_DELETED";
    /**
     * The trigger has no published presence — either the flow has never been
     * published, or the trigger's vertex is not part of the current published
     * version. The HTTP response is uniform 401 (matches NOT_FOUND) so external
     * callers cannot tell draft-only triggers apart from non-existent ones.
     */
    WebhookDeliveryResultENUM["TRIGGER_UNPUBLISHED"] = "TRIGGER_UNPUBLISHED";
    /**
     * A vendor endpoint-ownership challenge (Zoom `endpoint.url_validation`,
     * monday `create_webhook`) was recognized and answered (HTTP 200, verbatim
     * vendor-specific body). NOT a run-path outcome — no run is enqueued and no
     * ACCEPTED dedup claim is taken. Deliberately its own member rather than
     * reusing ACCEPTED: ACCEPTED is the key of the partial unique index
     * `UNIQUE ("triggerId","bodyHash") WHERE result = 'ACCEPTED'`, and a
     * claim-less ACCEPTED row would strand that index with a null flowRunId and
     * 409 the next genuine delivery of that body for the rest of the dedup
     * window. ruling #15.
     */
    WebhookDeliveryResultENUM["CHALLENGE"] = "CHALLENGE";
    /**
     * A verified event of a type that the trigger does not accept: its author selected others.
     * Answered with HTTP 200, and no run is started. Neither accepted nor rejected.
     */
    WebhookDeliveryResultENUM["EVENT_NOT_SELECTED"] = "EVENT_NOT_SELECTED";
})(WebhookDeliveryResultENUM || (WebhookDeliveryResultENUM = {}));
