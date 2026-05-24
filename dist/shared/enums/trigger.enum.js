"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WebhookDeliveryResultENUM = exports.SignatureStrategyENUM = exports.TriggerKindENUM = void 0;
var TriggerKindENUM;
(function (TriggerKindENUM) {
    TriggerKindENUM["WEBHOOK"] = "WEBHOOK";
    TriggerKindENUM["SCHEDULE"] = "SCHEDULE";
    TriggerKindENUM["QUEUE"] = "QUEUE";
    TriggerKindENUM["MANUAL"] = "MANUAL";
    TriggerKindENUM["POLLING"] = "POLLING";
})(TriggerKindENUM || (exports.TriggerKindENUM = TriggerKindENUM = {}));
var SignatureStrategyENUM;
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
})(SignatureStrategyENUM || (exports.SignatureStrategyENUM = SignatureStrategyENUM = {}));
var WebhookDeliveryResultENUM;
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
})(WebhookDeliveryResultENUM || (exports.WebhookDeliveryResultENUM = WebhookDeliveryResultENUM = {}));
