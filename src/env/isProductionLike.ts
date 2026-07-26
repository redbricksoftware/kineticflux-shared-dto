// The complete allowlist of environments that are NOT production-like. Mirrors
// svc's DEV_RELAXED_NODE_ENVS (SVC-SEC-009). Adding a member here WEAKENS every
// security control gated on isProductionLike() — see its contract below.
const NON_PRODUCTION_NODE_ENVS = new Set(['development', 'test']);

/**
 * Returns true when the environment must be treated as production-like.
 *
 * Use this instead of `process.env.NODE_ENV !== 'production'` whenever guarding
 * a security control that must also be active in staging (SSRF blocklist, Vault
 * TLS enforcement, strict CORS, Swagger suppression, etc.). Staging is treated
 * identically to production so that security controls are exercised before real
 * traffic hits production.
 *
 * FAIL-CLOSED CONTRACT (R5): this is an ALLOWLIST of explicitly-recognized
 * NON-production environments, not a denylist of production ones. Only a
 * normalized (trim + lowercase) `development` or `test` returns false. EVERY
 * other value returns true — including unset, empty, whitespace-only, and any
 * typo (`prod`, `prodution`, `dev`, `staign`). An env-var mistake can therefore
 * only ever ADD security controls, never silently remove them.
 *
 * This inverts the previous behavior, which returned false (= "not production")
 * for unset and unrecognized values — fail-OPEN. A service booted with NODE_ENV
 * absent got the full dev posture (Swagger exposed, permissive CORS, verbose
 * error bodies, relaxed secret-strength checks) with no boot failure to signal
 * it.
 *
 * Precedent: svc's `isDeployedEnv()` (SVC-SEC-009, `svc/src/shared/config/
 * isDeployedEnv.ts`) made exactly this inversion for the same reason — unset
 * counts as deployed, with a fail-safe allowlist of explicit dev values. The
 * two helpers now agree on the unset case; `isDeployedEnv`'s doc comment
 * describing that divergence as intentional predates this change.
 *
 * Local dev is unaffected: every service's `.env` ships an explicit
 * `NODE_ENV=development`, and jest sets `NODE_ENV=test`.
 *
 * Argument caveat: an explicit `undefined` argument is indistinguishable from
 * omission in JS, so it triggers the default parameter and re-reads
 * `process.env.NODE_ENV` rather than being judged as "unset". At runtime that
 * is the same value the caller would have read anyway, so the fail-closed
 * result is unchanged; in a TEST it means `isProductionLike(undefined)` returns
 * false under jest (ambient `NODE_ENV=test`). Pin the unset case by deleting
 * `process.env.NODE_ENV`, not by passing `undefined`.
 *
 * DTO-SEC-006 (retained): normalizes case and surrounding whitespace before
 * comparing, so `PRODUCTION`, `Production`, and `'production '` are all
 * production-like. Under the allowlist this normalization now protects the
 * other direction too — a `'Development '` still resolves to dev rather than
 * being misread as an unrecognized value.
 *
 * Audit ref: 2026-05-29-svc-connectors-secrets-findings.md HIGH-3;
 *            2026-05-29-cross-cutting-esm-infra-findings.md;
 *            SVC-SEC-009 (allowlist precedent)
 */
export function isProductionLike(nodeEnv: string | undefined = process.env.NODE_ENV): boolean {
  const normalized = nodeEnv?.trim().toLowerCase() ?? '';
  return !NON_PRODUCTION_NODE_ENVS.has(normalized);
}
