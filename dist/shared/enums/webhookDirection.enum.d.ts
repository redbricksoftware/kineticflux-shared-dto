/**
 * Direction of a webhook_deliveries row.
 *
 * Values are intentionally lowercase (`'inbound'`/`'outbound'`): they are the
 * existing serialized API-contract values and the persisted column data, so the
 * keys follow the UPPERCASE enum convention while the values preserve the wire
 * contract (same rationale as the vendor `environment` enums).
 */
export declare enum WebhookDirectionENUM {
    /** Trigger ingress hit (an external caller hitting our webhook URL). */
    INBOUND = "inbound",
    /** Outbound terminal notification we send to a configured webhook. */
    OUTBOUND = "outbound"
}
