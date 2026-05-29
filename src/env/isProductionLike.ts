/**
 * Returns true when the environment is production-like: 'production' or 'staging'.
 *
 * Use this instead of `process.env.NODE_ENV !== 'production'` whenever guarding
 * a security control that must also be active in staging (SSRF blocklist, Vault
 * TLS enforcement, etc.). Staging is treated identically to production so that
 * security controls are exercised before real traffic hits production.
 *
 * Audit ref: 2026-05-29-svc-connectors-secrets-findings.md HIGH-3;
 *            2026-05-29-cross-cutting-esm-infra-findings.md
 */
export function isProductionLike(nodeEnv: string | undefined = process.env.NODE_ENV): boolean {
  return nodeEnv === 'production' || nodeEnv === 'staging';
}
