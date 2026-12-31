import type { ChallengeResponse, ChallengeResponseArgs } from './triggerChallenge.js';

/**
 * monday.com's `create_webhook` challenge responder.
 *
 * monday's `create_webhook` GraphQL mutation sends a ONE-TIME POST containing
 * `{"challenge":"<token>"}` to the target URL and REFUSES to create the
 * subscription unless that exact token comes back in the response body
 * (developer.monday.com, "Webhooks / challenge"). Without this, monday webhooks
 * cannot be registered against a kineticflux endpoint at all.
 *
 * ─────────────────────────────────────────────────────────────────────────────
 * SECURITY — THIS IS AN UNAUTHENTICATED REFLECTOR. READ BEFORE LOOSENING.
 * ─────────────────────────────────────────────────────────────────────────────
 * monday sends the challenge with NO signature of any kind: no JWT, no HMAC,
 * no shared secret. That is not a kineticflux choice — it is the only way the
 * handshake can work, because the challenge is what BOOTSTRAPS the subscription
 * that later deliveries are signed under. So svc must consult this responder
 * BEFORE signature verification, which makes it the one ingress branch that
 * echoes attacker-influenced bytes without authenticating the caller.
 *
 * Every constraint below exists to bound that branch. In combination they mean
 * the most a caller can extract is: a `200 application/json` body of the exact
 * form `{"challenge":"<their own ≤512 printable-ASCII chars>"}` — no header
 * they control, no field of ours, nothing from the trigger, the flow, the org,
 * or any other request.
 *
 *  1. EXACT SHAPE, NOT "CONTAINS A CHALLENGE". The parsed body must be a JSON
 *     object whose ONLY own key is `challenge`. A body carrying `event`,
 *     `type`, or any other key — i.e. anything that could double as a real
 *     monday delivery, or as a payload shaped to be interesting when reflected
 *     — returns null and falls through to the ordinary signature-verified path.
 *     This is what "no other recognizable event fields" is enforced as: not a
 *     denylist of known event keys (which a new monday event type would defeat)
 *     but a whitelist of exactly one key.
 *  2. STRING ONLY. A non-string `challenge` (object, array, number) is
 *     rejected, so the response can never carry a caller-authored JSON
 *     structure — only a JSON string literal.
 *  3. LENGTH CAP. monday's challenge is a UUID-shaped token; 512 chars is far
 *     past that and keeps the endpoint from being used as an amplifier.
 *  4. PRINTABLE ASCII ONLY. No control characters, no newlines, no bidi/format
 *     codepoints — so nothing survives the echo that could confuse a log
 *     pipeline, a terminal, or a downstream parser.
 *  5. SERIALIZED BY `JSON.stringify`, never by concatenation, and svc answers
 *     `Content-Type: application/json` under a global `X-Content-Type-Options:
 *     nosniff` — so a browser navigated here cannot be made to execute the
 *     echoed bytes.
 *
 * What this branch canNOT do, and must never be allowed to: it does not read
 * the signing secret (svc passes `''`), does not enqueue a run, does not touch
 * the dedup claim, does not reveal whether a secret exists, and is reachable
 * only for a trigger whose `(flowId, triggerId)` UUID pair the caller already
 * knows, whose flow is published, and which is enabled — behind the same
 * per-IP and per-trigger rate limits as every other ingress request.
 *
 * Dependency-free by construction (one type-only import) so the light
 * `@kineticflux/runner/challenges` entry svc consumes stays light.
 */

/** Upper bound on the echoed token (constraint 3 above). */
export const MAX_MONDAY_CHALLENGE_LENGTH = 512;

/** Printable ASCII, no control characters and no non-ASCII (constraint 4 above). */
const PRINTABLE_ASCII = /^[\x20-\x7E]+$/;

export function mondayChallengeResponse(args: ChallengeResponseArgs): ChallengeResponse | null {
  const body = args.raw;
  if (body === null || typeof body !== 'object' || Array.isArray(body)) return null;

  // Constraint 1: exactly one own key, and it is `challenge`. `Object.keys`
  // sees only own enumerable properties, and `JSON.parse` defines even a
  // `"__proto__"` member as an own property, so a prototype-shaped body is
  // counted here rather than slipping past as "no extra keys".
  const keys = Object.keys(body);
  if (keys.length !== 1 || keys[0] !== 'challenge') return null;

  const challenge = (body as Record<string, unknown>)['challenge'];
  // Constraint 2.
  if (typeof challenge !== 'string') return null;
  // Constraint 3.
  if (challenge.length === 0 || challenge.length > MAX_MONDAY_CHALLENGE_LENGTH) return null;
  // Constraint 4.
  if (!PRINTABLE_ASCII.test(challenge)) return null;

  // Constraint 5: echo ONLY the challenge, re-serialized — never `args.raw`.
  return { status: 200, body: JSON.stringify({ challenge }) };
}
