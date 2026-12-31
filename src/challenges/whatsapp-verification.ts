import { timingSafeEqual } from 'node:crypto';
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
export const HUB_MODE_SUBSCRIBE = 'subscribe';

/**
 * Upper bound on the echoed challenge. Meta's `hub.challenge` is a short
 * numeric nonce (~10 digits in practice); the cap keeps a malformed or hostile
 * query from turning the response into an amplifier.
 */
export const MAX_HUB_CHALLENGE_LENGTH = 1024;

/**
 * Shortest configured token this responder will honour.
 *
 * Not a password-strength rule — it is the floor below which a token is
 * brute-forceable by an unauthenticated caller who already knows the endpoint
 * URL, at which point answering at all is worse than refusing to verify. The
 * canvas input's `info` tells operators to paste a generated value.
 */
export const MIN_VERIFY_TOKEN_LENGTH = 8;

/**
 * Longest configured token accepted. Guards the constant-time compare from
 * being handed an unbounded config value.
 */
export const MAX_VERIFY_TOKEN_LENGTH = 256;

/** Config key holding the operator's verification token on the trigger row. */
export const VERIFY_TOKEN_CONFIG_KEY = 'verifyToken';

/**
 * The character class the echoed challenge must fall inside: RFC 3986
 * *unreserved* characters.
 *
 * Meta's `hub.challenge` is a decimal nonce in practice and documented only as
 * a random string, so this is already a large superset of anything it sends.
 * Chosen over "printable ASCII" deliberately: the response body is
 * attacker-influenced bytes served from our own origin, and unreserved excludes
 * `< > " ' &`, whitespace and every control character — so the echo cannot
 * carry markup or a header-splitting sequence even if `text/plain` or the
 * global `nosniff` header were ever to regress. If Meta changes the nonce
 * format, verification fails loudly and this class is widened deliberately,
 * which is the right direction for the failure to point.
 */
const UNRESERVED_ONLY = /^[A-Za-z0-9._~-]+$/;

/**
 * Length-checked constant-time compare.
 *
 * `timingSafeEqual` THROWS on unequal lengths, so the length check has to come
 * first — but it must not be a fast reject that reveals the configured token's
 * length through timing. It does reveal it through the branch, which is
 * unavoidable with this primitive and harmless here: the token's length is not
 * secret, its bytes are.
 */
function tokensMatch(supplied: string, configured: string): boolean {
  const a = Buffer.from(supplied, 'utf8');
  const b = Buffer.from(configured, 'utf8');
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

/** Read the configured token off the trigger config, or `null` when it is unusable. */
function configuredToken(config: Record<string, unknown>): string | null {
  const raw = config[VERIFY_TOKEN_CONFIG_KEY];
  if (typeof raw !== 'string') return null;
  const token = raw.trim();
  if (token.length < MIN_VERIFY_TOKEN_LENGTH || token.length > MAX_VERIFY_TOKEN_LENGTH) return null;
  return token;
}

export function whatsappVerificationChallenge(args: VerificationChallengeArgs): VerificationChallengeResponse | null {
  const query = args.query;

  // Only the documented subscribe handshake. Meta sends nothing else on GET,
  // so an unrecognised mode is a probe, not a client we need to serve.
  if (query['hub.mode'] !== HUB_MODE_SUBSCRIBE) return null;

  const supplied = query['hub.verify_token'];
  const challenge = query['hub.challenge'];
  if (typeof supplied !== 'string' || typeof challenge !== 'string') return null;

  // Bound the echo BEFORE doing the crypto: a 10MB `hub.challenge` should cost
  // a length check, not an HMAC-adjacent comparison.
  if (challenge.length === 0 || challenge.length > MAX_HUB_CHALLENGE_LENGTH) return null;
  if (!UNRESERVED_ONLY.test(challenge)) return null;

  // Fail closed rather than verify against a missing or too-short token.
  const configured = configuredToken(args.config);
  if (configured === null) return null;
  if (supplied.length > MAX_VERIFY_TOKEN_LENGTH) return null;
  if (!tokensMatch(supplied, configured)) return null;

  // The challenge verbatim, as text — NOT JSON. Meta compares the response
  // bytes to the nonce it sent, so `"12345"` (quoted) fails verification.
  return { status: 200, body: challenge, contentType: 'text/plain; charset=utf-8' };
}
