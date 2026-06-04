/**
 * Single source of truth for the **internal HMAC** canonical signed string and
 * timestamp-skew window used on the `/internal/*` runner→svc / gateway→svc
 * channel. Before this helper the v1 canonical form (`method\npath\ntimestamp`)
 * and the ±skew constants were duplicated, kept in sync only by prose comments,
 * across three packages:
 *   - signer:   runner/src/worker/hmacSigner.ts
 *   - signer:   sse-gateway/src/sse/runOwnership.service.ts
 *   - verifier: svc/src/artifacts/guards/hmac-verifier.ts
 * That is the boundary-drift class that bit bug #48; this module removes the
 * duplication so signer and verifier can never diverge (security review SEC-3).
 *
 * Scope: this covers BOTH the v1 canonical string (`method\npath\ntimestamp`)
 * and the v2 form (`method\npath\ntimestamp\nnonce\nsha256hex(body)`). As of the
 * 2026-06-04 cutover, svc verifies v2 and the runner + gateway sign v2, so both
 * helpers are the cross-package single source of truth — signer and verifier
 * recompute the same string and can never drift (security review SEC-3).
 */

/** Max age (seconds) a signed timestamp may be in the past before it is rejected as EXPIRED. */
export const INTERNAL_HMAC_MAX_AGE_SEC = 30;

/** Max amount (seconds) a signed timestamp may be in the future (clock-skew tolerance). */
export const INTERNAL_HMAC_MAX_FUTURE_SEC = 5;

/**
 * v1 canonical signed string: `method\npath\ntimestamp`.
 *
 * `method` is the uppercase HTTP verb (e.g. `GET`, `POST`); `path` is the clean
 * request pathname (no query string / fragment); `timestampSec` is the
 * unix-epoch **seconds** string the signer also sends in `X-Internal-Timestamp`.
 * The signer HMAC-SHA256s this string with the shared `SVC_INTERNAL_TOKEN`; the
 * verifier recomputes it from the same inputs and compares in constant time.
 */
export function internalHmacCanonicalString(method: string, path: string, timestampSec: string): string {
  return `${method}\n${path}\n${timestampSec}`;
}

/**
 * v2 canonical signed string: `method\npath\ntimestamp\nnonce\nsha256hex(body)`.
 *
 * Extends the v1 base with a per-request `nonce` and the lowercase hex SHA-256 of
 * the exact request body bytes (`''` for bodyless GETs ⇒ sha256 of empty string).
 * Binding the body hash means a captured signature cannot be replayed against a
 * different payload on the same method+path; the nonce makes each request's
 * signed material unique. `bodyHashHex` is computed by the caller (signer and
 * verifier each `createHash('sha256').update(body).digest('hex')` over the bytes
 * they hold) so this module stays crypto-free and usable on every runtime.
 */
export function internalHmacCanonicalStringV2(method: string, path: string, timestampSec: string, nonce: string, bodyHashHex: string): string {
  return `${internalHmacCanonicalString(method, path, timestampSec)}\n${nonce}\n${bodyHashHex}`;
}
