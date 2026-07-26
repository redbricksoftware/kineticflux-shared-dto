// The complete allowlist of environments that are NOT production-like.
//
// Adding a member here is never a one-line change.
//
// It fires in BOTH directions at once. Directly, it switches OFF every
// production-like security control gated on isProductionLike(). And because
// svc's isDeployedEnv() now delegates to this helper (svc 815ca38d — it deleted
// its own DEV_RELAXED_NODE_ENVS copy), the same edit switches ON every dev-only
// relaxation gated on THAT: fetchPinned's allowPrivateTargets SSRF carve-out,
// the Assist baseUrl bypass, the connector egress guard, and the Vault / mail /
// OAuth-audit / agent-auth dev branches (~14 call sites). One edit, opposite
// signs. That is the whole point of the delegation — one predicate, two
// intent-named surfaces — and it is why this set is now the single security
// predicate on the NODE_ENV axis.
//
// Two OTHER allowlists describe the same axis and do not track this one:
//   - svc's RECOGNIZED_NODE_ENVS (assertRecognizedNodeEnv, SVC-SEC-133) refuses
//     to BOOT outside {development, test, staging, production}. A value added
//     here but not there is inert in svc while taking effect for any consumer
//     with no such boot gate — today that is sse-gateway; tomorrow, any new
//     consumer. That is the direction to edit carefully: no refusal signals it.
//   - runner keeps its own independent Set (runner/src/shared/isDeployedEnv.ts,
//     a deliberate separate implementation, not drift) and has no boot gate.
//
// So a complete change touches three places. Updating this set and svc's boot
// list still leaves runner's behind.
//
// Adding 'staging2' here does not give you a staging2 environment. It gives you
// a split brain.
//
// EXPORTED so consumers can pin that maintenance rule mechanically instead of
// trusting this comment: svc's and sse-gateway's config specs assert every
// member here is also in their own recognized-env list — the direction with no
// boot refusal to signal a miss.
//
// A FROZEN ARRAY is the exported source of truth, and the lookup Set is built
// from it and kept PRIVATE. That split is the whole point, not a style choice:
// exporting the Set itself would hand every consumer a live handle on the
// fail-closed predicate. `Object.freeze` does NOT protect a Set — its contents
// live in internal slots, so `.add('ci')` on a "frozen" Set still succeeds, and
// because the helper closes over that same instance the process would silently
// start treating 'ci' as non-production for every gated control. A ReadonlySet
// TYPE is no better: it is erased at runtime and one cast walks through it.
// R5's property is that a mistake can only ever ADD controls; a mutable export
// reintroduces removal, from code this time instead of from the environment.
// Object.freeze on an ARRAY is real, so the exported value cannot be edited and
// the private Set cannot be reached. Keep this shape.
//
// Membership is PINNED downstream: svc's and sse-gateway's config specs assert
// the exact contents, so changing a member here fails their suites by design.
// That is the intended friction, not a broken test — it is what forces the
// three-place edit above to be deliberate. The private Set is only a lookup
// copy of this frozen source of truth; keep them from drifting by never
// building it from a second literal.
export const NON_PRODUCTION_NODE_ENVS: readonly string[] = Object.freeze(['development', 'test']);
const NON_PRODUCTION_SET = new Set(NON_PRODUCTION_NODE_ENVS);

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
  return !NON_PRODUCTION_SET.has(normalized);
}
