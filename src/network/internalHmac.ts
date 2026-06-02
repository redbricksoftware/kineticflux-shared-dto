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
 * Scope: this covers the **v1** canonical string only — `method\npath\ntimestamp`.
 * The runner additionally defines a v2 form (`…\nnonce\nsha256hex(body)`), but
 * v2 lives only in the runner today (svc does not yet verify it), so there is no
 * cross-package duplication to centralize. When svc gains a v2 verifier, add a
 * `internalHmacCanonicalStringV2` here and migrate both arms together.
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
