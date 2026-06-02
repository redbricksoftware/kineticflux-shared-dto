import { createHmac } from 'node:crypto';
import {
  internalHmacCanonicalString,
  INTERNAL_HMAC_MAX_AGE_SEC,
  INTERNAL_HMAC_MAX_FUTURE_SEC,
} from '../../src/network/internalHmac.js';

describe('internalHmacCanonicalString (SEC-3 shared canonical form)', () => {
  it('produces the v1 canonical string `method\\npath\\ntimestamp`', () => {
    expect(internalHmacCanonicalString('GET', '/internal/runs/abc/owner', '1700000000')).toBe('GET\n/internal/runs/abc/owner\n1700000000');
  });

  it('does not mutate or normalize its inputs (verifier must recompute byte-for-byte)', () => {
    // lowercase verb, query-ish path, leading zero timestamp — all preserved verbatim
    expect(internalHmacCanonicalString('post', '/internal/x', '0001')).toBe('post\n/internal/x\n0001');
  });

  it('is HMAC round-trip stable — a signer and verifier using it agree', () => {
    const secret = 'shared-internal-token';
    const canonical = internalHmacCanonicalString('GET', '/internal/runs/r1/owner', '1700000123');
    const signed = createHmac('sha256', secret).update(canonical).digest('hex');
    // An independent verifier recomputing the canonical string from the same inputs matches.
    const verifierCanonical = internalHmacCanonicalString('GET', '/internal/runs/r1/owner', '1700000123');
    const recomputed = createHmac('sha256', secret).update(verifierCanonical).digest('hex');
    expect(recomputed).toBe(signed);
  });

  it('exposes the svc skew-window constants', () => {
    expect(INTERNAL_HMAC_MAX_AGE_SEC).toBe(30);
    expect(INTERNAL_HMAC_MAX_FUTURE_SEC).toBe(5);
  });
});
