import { createHash, createHmac } from 'node:crypto';
import {
  internalHmacCanonicalString,
  internalHmacCanonicalStringV2,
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

// shared-dto-15-F1: internalHmacCanonicalStringV2 is the LIVE production canonical form
// (svc verifies v2; runner + gateway sign v2 since the 2026-06-04 cutover). It had zero
// tests, leaving the 5-line layout open to silent drift.
describe('internalHmacCanonicalStringV2 (SEC-3 v2 — production canonical form)', () => {
  const METHOD = 'POST';
  const PATH = '/internal/artifacts';
  const TS = '1700000456';
  const NONCE = 'abc123def';
  const BODY = '{"runId":"r-1"}';
  const BODY_HASH = createHash('sha256').update(BODY).digest('hex');

  it('produces the exact 5-line layout method\\npath\\ntimestamp\\nnonce\\nbodyHashHex', () => {
    const canonical = internalHmacCanonicalStringV2(METHOD, PATH, TS, NONCE, BODY_HASH);
    const lines = canonical.split('\n');
    expect(lines).toHaveLength(5);
    expect(lines[0]).toBe(METHOD);
    expect(lines[1]).toBe(PATH);
    expect(lines[2]).toBe(TS);
    expect(lines[3]).toBe(NONCE);
    expect(lines[4]).toBe(BODY_HASH);
  });

  it('the first 3 lines of v2 equal the v1 canonical string verbatim', () => {
    const v1 = internalHmacCanonicalString(METHOD, PATH, TS);
    const v2 = internalHmacCanonicalStringV2(METHOD, PATH, TS, NONCE, BODY_HASH);
    // v2 = v1 + '\n' + nonce + '\n' + bodyHashHex
    expect(v2.startsWith(v1 + '\n')).toBe(true);
  });

  it('is HMAC round-trip stable — signer and verifier recomputing independently agree', () => {
    const secret = 'shared-internal-token';
    const signerCanonical = internalHmacCanonicalStringV2(METHOD, PATH, TS, NONCE, BODY_HASH);
    const signature = createHmac('sha256', secret).update(signerCanonical).digest('hex');
    const verifierCanonical = internalHmacCanonicalStringV2(METHOD, PATH, TS, NONCE, BODY_HASH);
    const recomputed = createHmac('sha256', secret).update(verifierCanonical).digest('hex');
    expect(recomputed).toBe(signature);
  });

  it('produces a DIFFERENT signature for a different body hash (replay prevention)', () => {
    const secret = 'shared-internal-token';
    const hash1 = createHash('sha256').update('{"runId":"r-1"}').digest('hex');
    const hash2 = createHash('sha256').update('{"runId":"r-2"}').digest('hex');
    const sig1 = createHmac('sha256', secret).update(internalHmacCanonicalStringV2(METHOD, PATH, TS, NONCE, hash1)).digest('hex');
    const sig2 = createHmac('sha256', secret).update(internalHmacCanonicalStringV2(METHOD, PATH, TS, NONCE, hash2)).digest('hex');
    expect(sig1).not.toBe(sig2);
  });

  it('produces a DIFFERENT signature for a different nonce (uniqueness)', () => {
    const secret = 'shared-internal-token';
    const sig1 = createHmac('sha256', secret).update(internalHmacCanonicalStringV2(METHOD, PATH, TS, 'nonce-A', BODY_HASH)).digest('hex');
    const sig2 = createHmac('sha256', secret).update(internalHmacCanonicalStringV2(METHOD, PATH, TS, 'nonce-B', BODY_HASH)).digest('hex');
    expect(sig1).not.toBe(sig2);
  });

  it('preserves inputs verbatim (no normalization)', () => {
    const canonical = internalHmacCanonicalStringV2('post', '/internal/x', '0001', 'nonce-x', 'aabbcc');
    expect(canonical).toBe('post\n/internal/x\n0001\nnonce-x\naabbcc');
  });
});
