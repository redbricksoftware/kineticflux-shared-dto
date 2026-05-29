import { signWebhookBody, verifyWebhookSignature, parseWebhookTimestamp } from '../../src/network/webhookSignature.js';

describe('webhook signature', () => {
  const secret = 'whsec_test';
  const body = JSON.stringify({ event: 'x', n: 1 });

  it('sign produces sha256=<hex> and verify accepts it', () => {
    const sig = signWebhookBody(body, secret);
    expect(sig).toMatch(/^sha256=[0-9a-f]{64}$/);
    expect(verifyWebhookSignature(body, sig, secret)).toBe(true);
  });

  it('verify rejects a tampered body', () => {
    const sig = signWebhookBody(body, secret);
    expect(verifyWebhookSignature(body + ' ', sig, secret)).toBe(false);
  });

  it('verify rejects an empty secret (fail closed — do not treat unsigned as valid)', () => {
    expect(verifyWebhookSignature(body, signWebhookBody(body, secret), '')).toBe(false);
    expect(() => signWebhookBody(body, '')).toThrow(/secret/i);
  });

  it('verify is constant-time-safe against malformed header', () => {
    expect(verifyWebhookSignature(body, 'garbage', secret)).toBe(false);
    expect(verifyWebhookSignature(body, '', secret)).toBe(false);
  });

  it('parseWebhookTimestamp accepts ISO-8601 and unix-epoch-seconds', () => {
    expect(parseWebhookTimestamp('2026-05-28T00:00:00Z')).toBe(Date.parse('2026-05-28T00:00:00Z'));
    expect(parseWebhookTimestamp('1748390400')).toBe(1748390400_000);
    expect(parseWebhookTimestamp('not-a-date')).toBeNull();
  });
});
