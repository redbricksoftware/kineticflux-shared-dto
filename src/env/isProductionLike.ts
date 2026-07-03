/**
 * Returns true when the environment is production-like: 'production' or 'staging'.
 *
 * Use this instead of `process.env.NODE_ENV !== 'production'` whenever guarding
 * a security control that must also be active in staging (SSRF blocklist, Vault
 * TLS enforcement, etc.). Staging is treated identically to production so that
 * security controls are exercised before real traffic hits production.
 *
 * DTO-SEC-006: normalizes case and surrounding whitespace before comparing —
 * a deploy manifest setting `NODE_ENV=PRODUCTION`, `Production`, or
 * `'production '` (trailing whitespace) used to fail OPEN (evaluate as NOT
 * production-like), silently disabling every security control gated on this
 * function. Normalizing can only make MORE values match 'production'/
 * 'staging' than before, never fewer, so this is a fail-SAFER change — it
 * cannot newly treat a real dev/test env as production-like.
 *
 * Audit ref: 2026-05-29-svc-connectors-secrets-findings.md HIGH-3;
 *            2026-05-29-cross-cutting-esm-infra-findings.md
 */
export function isProductionLike(nodeEnv: string | undefined = process.env.NODE_ENV): boolean {
  const normalized = nodeEnv?.trim().toLowerCase();
  return normalized === 'production' || normalized === 'staging';
}
