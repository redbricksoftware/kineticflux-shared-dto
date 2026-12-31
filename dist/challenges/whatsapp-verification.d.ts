import type { VerificationChallengeArgs, VerificationChallengeResponse } from './triggerChallenge.js';
/**
 * Meta's webhook endpoint-verification handshake (WhatsApp Cloud API,
 * Messenger, Instagram — one shared mechanism across the Graph products).
 *
 * When an operator saves a Callback URL in the Meta App Dashboard, Meta issues:
 *   GET <callback-url>?hub.mode=subscribe
 *                     &hub.verify_token=<the token the operator typed>
 *                     &hub.challenge=<one-time nonce>
 * and will not create the subscription unless the endpoint answers 200 with the
 * `hub.challenge` value AS THE ENTIRE BODY. Quoting it as JSON fails — Meta
 * compares the raw response bytes.
 * (developers.facebook.com/docs/graph-api/webhooks/getting-started, verified
 * 2026-08-11.)
 *
 * SECURITY MODEL — read before changing anything here
 * ===================================================
 * This runs on an UNAUTHENTICATED request and its return value is bytes the
 * caller supplied. There is no signature to check first: a GET has no body to
 * sign and Meta sends no signature header on this request, so this function is
 * the only gate. Four properties are load-bearing:
 *
 *  1. **Constant-time token comparison.** Lengths are compared first (a plain
 *     `===` or an unequal-length `timingSafeEqual` throw would leak length and
 *     prefix), then `timingSafeEqual` over the bytes.
 *  2. **Fail closed on a weak or absent configured token.** A trigger whose
 *     `verifyToken` is missing, blank or shorter than
 *     {@link MIN_VERIFY_TOKEN_LENGTH} returns null, so a half-configured
 *     trigger is never an open reflector.
 *  3. **Bounded echo.** The challenge is length-capped and restricted to RFC
 *     3986 unreserved characters, so this endpoint cannot be turned into an
 *     amplifier or a vehicle for serving hostile bytes from our origin.
 *     `text/plain` plus the global `nosniff` header is the second layer.
 *  4. **The token is NOT the signing secret.** Meta transmits `verify_token` in
 *     a QUERY STRING — logged by proxies, access logs and referrers. The
 *     `X-Hub-Signature-256` App Secret must never travel there, so the two are
 *     separate values by design: this one is a subscription-handshake nonce
 *     stored in the trigger's config, the App Secret stays in Vault and is
 *     never read on this path.
 *
 * What a leaked `verifyToken` actually buys an attacker: the ability to complete
 * a webhook subscription pointing at this endpoint — IF they also know both
 * endpoint UUIDs. Their deliveries then still fail `X-Hub-Signature-256` against
 * the App Secret we hold, so no payload is ever accepted. That bounded
 * consequence is why the token is allowed to live in flow config rather than
 * requiring a second Vault-backed secret.
 *
 * Deliberately dependency-free (`node:crypto` + a type-only import) so the light
 * `@kineticflux/runner/challenges` entry svc consumes never pulls the engine or
 * a vendor SDK.
 */
/** Meta's only supported `hub.mode` for endpoint verification. */
export declare const HUB_MODE_SUBSCRIBE = "subscribe";
/**
 * Upper bound on the echoed challenge. Meta's `hub.challenge` is a short
 * numeric nonce (~10 digits in practice); the cap keeps a malformed or hostile
 * query from turning the response into an amplifier.
 */
export declare const MAX_HUB_CHALLENGE_LENGTH = 1024;
/**
 * Shortest configured token this responder will honour.
 *
 * Not a password-strength rule — it is the floor below which a token is
 * brute-forceable by an unauthenticated caller who already knows the endpoint
 * URL, at which point answering at all is worse than refusing to verify. The
 * canvas input's `info` tells operators to paste a generated value.
 */
export declare const MIN_VERIFY_TOKEN_LENGTH = 8;
/**
 * Longest configured token accepted. Guards the constant-time compare from
 * being handed an unbounded config value.
 */
export declare const MAX_VERIFY_TOKEN_LENGTH = 256;
/** Config key holding the operator's verification token on the trigger row. */
export declare const VERIFY_TOKEN_CONFIG_KEY = "verifyToken";
export declare function whatsappVerificationChallenge(args: VerificationChallengeArgs): VerificationChallengeResponse | null;
