import { createHash, createHmac, timingSafeEqual } from 'node:crypto';

/**
 * Pure HMAC-SHA256 sign + verify primitive used by the generic WebhookTrigger.
 *
 * Mirrors langflow's `services/runs/webhook_sign.py`:
 * - body is the raw request bytes (caller responsibility — DO NOT pre-parse)
 * - signature is `sha256=<hex>`
 * - constant-time compare via `crypto.timingSafeEqual`
 *
 * Usage from svc:
 *   const ok = verifyHmacSignature({ secret, body: rawBuf, header: req.headers['x-kf-signature'] });
 *
 * Phase 2 (ADP) will reuse `signHmacSha256` directly, possibly over
 * `${timestamp}.${body}` for replay-protected variants.
 */

export interface HmacSignOptions {
  /** Plaintext signing secret (UTF-8). */
  secret: string;
  /** Raw request body bytes. Pass a Buffer; do not stringify a parsed object. */
  body: Buffer;
}

export interface HmacVerifyOptions extends HmacSignOptions {
  /** The full header value as received, e.g. `sha256=abc123...`. */
  header: string | undefined | null;
}

/**
 * Returns the canonical signature string `sha256=<hex>`. Use this on the
 * sender side and for "what we expected" diagnostics in the audit log.
 */
export function signHmacSha256({ secret, body }: HmacSignOptions): string {
  const mac = createHmac('sha256', secret).update(body).digest('hex');
  return `sha256=${mac}`;
}

/**
 * Constant-time verification. Returns false (never throws) on any bad-input
 * shape: missing header, wrong prefix, wrong hex length, mismatched bytes.
 *
 * The compare is constant-time AND length-independent (see
 * `constantTimeStringEqual`), so there is no "fast 401 vs slow 401" timing
 * oracle on either the digest bytes or its length — the spec §3.7 / §9 hazard.
 */
export function verifyHmacSignature({ secret, body, header }: HmacVerifyOptions): boolean {
  const expected = signHmacSha256({ secret, body });
  return constantTimeStringEqual(expected, header);
}

/**
 * Constant-time, length-independent string equality. Used internally for the
 * HMAC digest compare (where `expected` is the fixed-width `sha256=<hex>`) and
 * directly by svc's variable-length-secret strategies — apiKey, ADP
 * shared-secret (Phase 2), and the webhook-poll API-key guard — which pass a
 * caller-configured secret as `expected`.
 *
 * We compare fixed-width SHA-256 digests of both sides rather than the raw
 * strings. Because every digest is exactly 32 bytes, `timingSafeEqual` always
 * runs over the same width regardless of either input's length — so the compare
 * leaks nothing about the length of `expected` (the secret). This closes the
 * length-oracle that a pad-to-`expected`-length compare leaves open on the
 * variable-length bearer path. SHA-256's collision resistance makes "equal
 * digests" <=> "equal inputs" in practice, so string semantics are preserved
 * (an empty/nullish candidate hashes to a different digest → false).
 *
 * Residual: hashing time is O(input length), but `expected` is a fixed secret
 * (constant per deployment, not attacker-varied) and `candidate` is fully
 * attacker-known, so neither hash cost reveals a secret. svc ingress bounds
 * request/header size, capping candidate length.
 */
export function constantTimeStringEqual(expected: string, candidate: string | undefined | null): boolean {
  const candidateRaw = typeof candidate === 'string' ? candidate : '';
  const expectedDigest = createHash('sha256').update(expected, 'utf8').digest();
  const candidateDigest = createHash('sha256').update(candidateRaw, 'utf8').digest();
  return timingSafeEqual(expectedDigest, candidateDigest);
}
