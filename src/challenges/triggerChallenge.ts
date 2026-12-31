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

/**
 * What a challenge responder is given. Deliberately narrow: a responder is a
 * PURE function of the request, so it can be unit-tested without svc and reused
 * verbatim by the Trigger class and by svc's ingress.
 */
export interface ChallengeResponseArgs {
  /** The PARSED JSON body. svc parses once and passes the object. */
  raw: unknown;
  /** Request headers, keys already lowercased by the ingress controller. */
  headers: Record<string, string>;
  /**
   * The trigger's resolved signing secret, or `''` when none is available.
   *
   * SECURITY: never log this, and never interpolate it into a message string —
   * `@kineticflux/logger` redacts by KEY only. A responder that needs a secret
   * MUST fail closed (return `null`) on the empty string rather than HMAC with
   * an empty key, which is publicly computable.
   */
  secret: string;
}

/**
 * The response svc sends verbatim. `body` is an already-serialized string
 * (never an object) so the responder — not svc — owns the exact bytes the
 * vendor's verifier hashes or compares. svc sets `Content-Type: application/json`.
 */
export interface ChallengeResponse {
  status: number;
  body: string;
}

/** `null` means "this is not a challenge request" — the ordinary 202 path runs. */
export type ChallengeResponder = (args: ChallengeResponseArgs) => ChallengeResponse | null;

// ---------------------------------------------------------------------------
// GET-verification seam
// ---------------------------------------------------------------------------

/**
 * The SECOND handshake shape, and a structurally different one: a vendor that
 * proves endpoint ownership with an HTTP **GET** carrying query parameters,
 * before it will accept the subscription at all.
 *
 * Meta (WhatsApp Cloud API, Messenger, Instagram) is the canonical case:
 *   GET /webhooks/<flowId>/<triggerId>
 *       ?hub.mode=subscribe&hub.verify_token=<operator token>&hub.challenge=<nonce>
 * must answer 200 with the bare `hub.challenge` value as the WHOLE body.
 *
 * WHY IT CANNOT REUSE `ChallengeResponder`
 * ----------------------------------------
 * Three incompatibilities, each of which alone would force a separate type:
 *  - there is no body, so `raw` is meaningless and the POST ingress's parse /
 *    body-cap / bodyHash preamble does not apply;
 *  - the answer is NOT JSON. Meta compares the response bytes to the nonce it
 *    sent, so wrapping it in a JSON string (`"12345"`, with quotes) fails
 *    verification. Hence the explicit `contentType`;
 *  - it takes the trigger's stored `config` instead of a `secret`. See the
 *    security note below — that difference is deliberate, not incidental.
 *
 * SECURITY — THIS BRANCH IS UNAUTHENTICATED, BY PROTOCOL
 * -----------------------------------------------------
 * A GET has no body to sign, and Meta sends no signature header on it, so there
 * is no ordering in which the request could be signature-verified first. The
 * responder is therefore the ONLY gate, and it must:
 *  1. compare the caller-supplied token against the configured one in CONSTANT
 *     TIME, on a length check first (never a short-circuiting `===`);
 *  2. fail CLOSED — return `null` — on an absent, empty or implausibly short
 *     configured token, so a half-configured trigger is not an open reflector;
 *  3. BOUND what it echoes: length-capped and character-class-checked, because
 *     whatever it returns is attacker-controlled bytes served from our origin.
 *
 * The verification token is deliberately NOT the trigger's signing secret and
 * is NOT read from Vault. The vendor puts it in a QUERY STRING, which is
 * recorded by access logs, proxies and referrers — routing the delivery-signing
 * key through there would leak the key that forges deliveries. It is a
 * subscription-handshake nonce and lives in the trigger's config as such.
 * Because no Vault read happens here, an unauthenticated GET flood also cannot
 * be used as a secret-resolution amplifier.
 */
export interface VerificationChallengeArgs {
  /** Query parameters, keys verbatim as sent (Meta uses dotted keys like `hub.mode`). */
  query: Record<string, string>;
  /** Request headers, keys already lowercased by the ingress controller. */
  headers: Record<string, string>;
  /**
   * The trigger's stored config (`Trigger.config` jsonb) — where the
   * canvas-authored verification token lives. Passed whole rather than as a
   * named field so a second vendor with a differently-named token needs no
   * change to this contract.
   */
  config: Record<string, unknown>;
}

/**
 * The response svc sends verbatim. `body` is the exact bytes the vendor
 * compares, and `contentType` is part of the contract because these handshakes
 * are NOT JSON — Meta wants `text/plain`.
 */
export interface VerificationChallengeResponse {
  status: number;
  body: string;
  contentType: string;
}

/**
 * `null` means "not a valid verification request" — svc answers its uniform
 * unauthenticated rejection, so a wrong token is indistinguishable from an
 * unknown trigger.
 */
export type VerificationResponder = (args: VerificationChallengeArgs) => VerificationChallengeResponse | null;
