import { createHmac } from 'node:crypto';
import type { ChallengeResponse, ChallengeResponseArgs } from './triggerChallenge.js';

/**
 * Zoom's `endpoint.url_validation` challenge responder.
 *
 * Zoom proves endpoint ownership by POSTing
 *   {"event":"endpoint.url_validation","payload":{"plainToken":"…"}}
 * and requiring a 200 within 3 seconds carrying
 *   {"plainToken":"…","encryptedToken":"<hex HMAC-SHA256(plainToken, secretToken)>"}
 * keyed by the app's Secret Token — the SAME secret that signs every ordinary
 * delivery (developers.zoom.us, "Validate your webhook endpoint URL").
 *
 * SECURITY — this responder runs only on a request that has ALREADY passed
 * `ZoomSignatureStrategy` in svc. The validation POST is signed exactly like any
 * other Zoom delivery (`x-zm-signature` + `x-zm-request-timestamp`), so there is
 * no reason to weaken verification for it, and svc's registry entry marks it
 * `requiresVerifiedSignature: true` to enforce that ordering. Consequences:
 *  - the plainToken is attacker-supplied ONLY by an attacker who already holds
 *    the Secret Token, at which point they can forge any delivery anyway;
 *  - the HMAC is over the token, never over the response, so nothing about the
 *    secret leaks beyond what Zoom's own protocol publishes.
 *
 * Fails CLOSED on an empty secret: HMAC with an empty key is publicly
 * computable, so answering would hand any caller a valid-looking proof of
 * ownership. svc rejects an unresolvable secret before this point; the guard is
 * belt-and-braces for a future caller that does not.
 *
 * This module is deliberately dependency-free (`node:crypto` + a type-only
 * import) so the light `@kineticflux/runner/challenges` entry svc consumes
 * never pulls the engine or a vendor SDK.
 */

/** Zoom's event discriminator for the ownership challenge. */
export const ZOOM_URL_VALIDATION_EVENT = 'endpoint.url_validation';

/**
 * Upper bound on the echoed token. Zoom's plainToken is a short opaque string
 * (~16 chars in practice); the cap keeps a malformed or hostile body from
 * turning the response into an amplifier.
 */
export const MAX_ZOOM_PLAIN_TOKEN_LENGTH = 1024;

export function zoomChallengeResponse(args: ChallengeResponseArgs): ChallengeResponse | null {
  const envelope = args.raw;
  if (envelope === null || typeof envelope !== 'object' || Array.isArray(envelope)) return null;

  const record = envelope as Record<string, unknown>;
  if (record['event'] !== ZOOM_URL_VALIDATION_EVENT) return null;

  const payload = record['payload'];
  if (payload === null || typeof payload !== 'object' || Array.isArray(payload)) return null;

  const plainToken = (payload as Record<string, unknown>)['plainToken'];
  if (typeof plainToken !== 'string') return null;
  if (plainToken.length === 0 || plainToken.length > MAX_ZOOM_PLAIN_TOKEN_LENGTH) return null;

  // Fail closed rather than sign with an empty key (see the doc block).
  if (args.secret.length === 0) return null;

  const encryptedToken = createHmac('sha256', args.secret).update(plainToken, 'utf8').digest('hex');
  return { status: 200, body: JSON.stringify({ plainToken, encryptedToken }) };
}
