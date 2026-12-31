/**
 * The Trigger contract's endpoint-ownership challenge seam.
 *
 * WHY THIS EXISTS
 * ---------------
 * Some vendors will not finish registering a webhook endpoint until the
 * endpoint proves ownership by echoing a one-time value **in the HTTP response
 * body**:
 *
 *  - Zoom POSTs `{"event":"endpoint.url_validation","payload":{"plainToken":…}}`
 *    and requires a 200 carrying `{plainToken, encryptedToken}` where
 *    `encryptedToken = hex HMAC-SHA256(plainToken, secretToken)`.
 *  - monday.com POSTs `{"challenge":"<token>"}` from its `create_webhook`
 *    mutation and REFUSES to create the subscription unless the exact challenge
 *    is echoed back.
 *
 * The generic Archetype-A ingress (`svc` `POST /webhooks/:flowId/:triggerId`)
 * answers a fixed 202 envelope, so before this seam existed those triggers were
 * structurally unusable — the alternative being a ~550-LOC Archetype-B
 * controller per vendor, which is exactly what the trigger workstream exists to
 * avoid.
 *
 * THE SEAM
 * --------
 * A Trigger MAY declare `static challengeResponse`. svc consults it on the
 * ingress path and, when it returns non-null, answers with that status and body
 * INSTEAD of enqueueing a run. Returning `null` — the case for every ordinary
 * delivery and for all 16 triggers that do not declare the hook — leaves the
 * 202 path byte-identical.
 *
 * These types live in the engine (rather than next to the registry in
 * `src/challenges/`) because the ESLint layer boundary forbids
 * `src/connectors/**` from importing `src/triggers/**`, and the vendor
 * implementations sit inside their connector bundles. Every consumer imports
 * them type-only, so nothing here is emitted into the light `./challenges`
 * entry's runtime closure.
 */
export {};
