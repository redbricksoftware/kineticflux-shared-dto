import { jest } from '@jest/globals';
import { normalizeNumericHost } from '../../src/network/normalizeHost.js';

// Under native ESM, `node:dns/promises` is a frozen module namespace, so the
// CJS `jest.spyOn(dns, 'lookup')` approach throws. Mock the whole module before
// importing the SUT, then drive resolution via `lookupMock` per test.
const lookupMock = jest.fn<() => Promise<Array<{ address: string; family: number }>>>();

jest.unstable_mockModule('node:dns/promises', () => ({
  __esModule: true,
  lookup: lookupMock,
  default: { lookup: lookupMock },
}));

const { assertPublicUrlAsync, assertPublicUrlResolved, assertPublicUrlSync } = await import('../../src/network/assertPublicUrl.js');

afterEach(() => {
  lookupMock.mockReset();
});

describe('normalizeNumericHost range guard', () => {
  it('leaves out-of-range numeric hosts UNCHANGED instead of fabricating an IP', () => {
    // Each of these has a part exceeding its byte-width budget; none may be folded.
    for (const h of ['256.256.256.256', '999999999999', '4462739457', '1.2.3.256', '300.1', '0x1.0xffffffff']) {
      expect(normalizeNumericHost(h)).toBe(h);
    }
  });

  it('folds well-formed inet_aton encodings to canonical dotted-quad', () => {
    // This assertion used to require these inputs to come back VERBATIM, on the
    // premise that `ipaddr.isValid` already implied a canonical textual IP so the
    // fold was a no-op safety net. That premise was wrong — ipaddr.js's parser
    // implements the inet_aton encodings, so the early return matched precisely the
    // forms the fold existed to canonicalize and the helper never folded anything.
    // Callers that PIN the returned value (assertPublicUrlResolved -> fetchPinned,
    // runner's pinnedHost) need a real address here, not the encoding.
    // Full coverage lives in tests/network/normalizeHost.test.ts.
    expect(normalizeNumericHost('2130706433')).toBe('127.0.0.1');
    expect(normalizeNumericHost('0x7f000001')).toBe('127.0.0.1');
    expect(normalizeNumericHost('017700000001')).toBe('127.0.0.1');
    expect(normalizeNumericHost('127.1')).toBe('127.0.0.1');
    expect(normalizeNumericHost('168430081')).toBe('10.10.10.1');
  });
});

describe('assertPublicUrlAsync', () => {
  it('rejects http://169.254.169.254 (IMDS)', async () => {
    await expect(assertPublicUrlAsync('http://169.254.169.254/latest/meta-data/', 'url')).rejects.toThrow(/host not allowed/i);
  });

  it('rejects rfc-1918 IPs', async () => {
    for (const ip of ['10.0.0.1', '172.16.0.1', '192.168.1.1']) {
      await expect(assertPublicUrlAsync(`http://${ip}/`, 'url')).rejects.toThrow(/host not allowed/i);
    }
  });

  it('rejects loopback and localhost', async () => {
    for (const h of ['127.0.0.1', '::1', 'localhost']) {
      await expect(assertPublicUrlAsync(`http://${h}/`, 'url')).rejects.toThrow(/host not allowed/i);
    }
  });

  // DTO-BUG-015: the FQDN-root trailing-dot form must not bypass the loopback guard.
  it('rejects the trailing-dot (FQDN-root) loopback forms', async () => {
    for (const u of ['http://localhost./', 'http://LOCALHOST./', 'http://foo.localhost./', 'http://localhost../']) {
      await expect(assertPublicUrlAsync(u, 'url')).rejects.toThrow(/host not allowed/i);
    }
  });

  it('rejects numeric IPv4 encodings that decode to loopback (decimal/hex/octal)', async () => {
    for (const h of ['2130706433', '0x7f000001', '0x7f.0.0.1', '017700000001']) {
      await expect(assertPublicUrlAsync(`http://${h}/`, 'url')).rejects.toThrow(/host not allowed/i);
    }
  });

  it('rejects IPv4-mapped IPv6 to a private v4', async () => {
    await expect(assertPublicUrlAsync('http://[::ffff:10.0.0.1]/', 'url')).rejects.toThrow(/host not allowed/i);
  });

  it('rejects public DNS name that resolves to private IP (DNS rebinding)', async () => {
    lookupMock.mockResolvedValue([{ address: '10.0.0.1', family: 4 }]);
    await expect(assertPublicUrlAsync('http://rebind.example.test/', 'url')).rejects.toThrow(/host not allowed/i);
  });

  it('rejects when ANY resolved address is private (multi-A record)', async () => {
    lookupMock.mockResolvedValue([
      { address: '93.184.216.34', family: 4 },
      { address: '127.0.0.1', family: 4 },
    ]);
    await expect(assertPublicUrlAsync('http://mixed.example.test/', 'url')).rejects.toThrow(/host not allowed/i);
  });

  it('accepts a regular https URL with a public IP', async () => {
    lookupMock.mockResolvedValue([{ address: '93.184.216.34', family: 4 }]);
    await expect(assertPublicUrlAsync('https://example.com/', 'url')).resolves.toBeUndefined();
  });

  it('rejects unknown schemes', async () => {
    await expect(assertPublicUrlAsync('file:///etc/passwd', 'url')).rejects.toThrow(/host not allowed/i);
    await expect(assertPublicUrlAsync('javascript:alert(1)', 'url')).rejects.toThrow(/host not allowed/i);
  });

  it('rejects URLs with embedded credentials', async () => {
    await expect(assertPublicUrlAsync('https://user:pass@example.com/', 'url')).rejects.toThrow(/host not allowed/i);
  });

  it('rejects bare (bracket-less) IPv6 loopback authority http://::1/', async () => {
    await expect(assertPublicUrlAsync('http://::1/', 'url')).rejects.toThrow(/host not allowed/i);
  });

  it('rejects an in-range numeric host that folds to a private IP', async () => {
    // 168430081 (decimal, single part, < 2^32) folds to 0x0A0A0A01 = 10.10.10.1 (RFC-1918).
    await expect(assertPublicUrlAsync('http://168430081/', 'url')).rejects.toThrow(/host not allowed/i);
  });

  it('does NOT fabricate an IP from out-of-range numeric garbage (rejected, never accepted as public)', async () => {
    // 4462739457 (> 2^32) and 256.256.256.256 have out-of-range parts. The range-guarded fold
    // leaves them UNCHANGED so they are never synthesized into a plausible (possibly public) IP.
    // They fail closed: either `new URL()` rejects them outright, or they fall through to DNS,
    // which also rejects. Force ENOTFOUND so any DNS-reaching case is hermetic. The contract is
    // simply: REJECT, never resolve to undefined (which would mean "accepted as public").
    lookupMock.mockRejectedValue(Object.assign(new Error('ENOTFOUND'), { code: 'ENOTFOUND' }));
    await expect(assertPublicUrlAsync('http://4462739457/', 'url')).rejects.toThrow();
    await expect(assertPublicUrlAsync('http://256.256.256.256/', 'url')).rejects.toThrow();
  });

  it('rethrows DNS resolution failure in the field-scoped shape', async () => {
    lookupMock.mockRejectedValue(Object.assign(new Error('ENOTFOUND'), { code: 'ENOTFOUND' }));
    await expect(assertPublicUrlAsync('http://no-such-host.example.test/', 'url')).rejects.toThrow(/url: host not allowed/i);
  });

  it('honors a custom allowedSchemes set (permits ftp, still gates http)', async () => {
    lookupMock.mockResolvedValue([{ address: '93.184.216.34', family: 4 }]);
    const onlyFtp = new Set(['ftp:']);
    await expect(assertPublicUrlAsync('ftp://example.com/', 'url', { allowedSchemes: onlyFtp })).resolves.toBeUndefined();
    await expect(assertPublicUrlAsync('http://example.com/', 'url', { allowedSchemes: onlyFtp })).rejects.toThrow(/host not allowed/i);
  });

  it('allows localhost through preflight when rejectLoopbackHostname is false', async () => {
    // Opting out of the loopback-name guard means resolution decides; force a public IP.
    lookupMock.mockResolvedValue([{ address: '93.184.216.34', family: 4 }]);
    await expect(assertPublicUrlAsync('http://localhost/', 'url', { rejectLoopbackHostname: false })).resolves.toBeUndefined();
  });

  // DTO-TEST-016: a bare `.catch(e => expect(...))` runs ZERO assertions if the
  // guard regresses to resolving instead of rejecting — the test then passes
  // vacuously. `expect.assertions(1)` makes that regression fail the test
  // (jest fails the test if exactly 1 assertion was not recorded by the end).
  it('does not echo the resolved IP in the DNS-blocked error (SSRF oracle prevention)', async () => {
    expect.assertions(1);
    // Force the mock DNS to return a private IP; the error must not leak it.
    lookupMock.mockResolvedValue([{ address: '10.0.0.1', family: 4 }]);
    await assertPublicUrlAsync('http://rebind.example.test/', 'serverUrl').catch((e: Error) => {
      expect(e.message).not.toMatch(/10\.0\.0\.1/);
    });
  });

  it('does not echo the hostname in the DNS-failure error', async () => {
    expect.assertions(1);
    lookupMock.mockRejectedValue(Object.assign(new Error('ENOTFOUND'), { code: 'ENOTFOUND' }));
    await assertPublicUrlAsync('http://no-such-host.example.test/', 'serverUrl').catch((e: Error) => {
      expect(e.message).not.toMatch(/no-such-host/);
    });
  });

  it('does not echo the blocked literal IP in the error message', async () => {
    expect.assertions(1);
    await assertPublicUrlAsync('http://169.254.169.254/', 'serverUrl').catch((e: Error) => {
      expect(e.message).not.toMatch(/169\.254/);
    });
  });

  it('error message uses generic host-not-allowed form', async () => {
    lookupMock.mockResolvedValue([{ address: '10.0.0.1', family: 4 }]);
    await expect(assertPublicUrlAsync('http://rebind.example.test/', 'serverUrl'))
      .rejects.toThrow(/serverUrl: host not allowed/);
  });


  it('says why in the cause, for a caller that can try again, and names no host there (svc-1007-03)', async () => {
    for (const code of ['EAI_AGAIN', 'ENOTFOUND']) {
      lookupMock.mockRejectedValue(Object.assign(new Error(`getaddrinfo ${code} db.internal.example.com`), { code, hostname: 'db.internal.example.com' }));
      await expect(assertPublicUrlAsync('https://db.internal.example.com/', 'url')).rejects.toMatchObject({ message: 'url: host not allowed', cause: { code } });
      await assertPublicUrlAsync('https://db.internal.example.com/', 'url').catch((e: Error) => expect(e.cause).toEqual({ code }));
    }
    lookupMock.mockImplementation(() => new Promise(() => undefined));
    await expect(assertPublicUrlAsync('https://example.com/', 'url', { dnsTimeoutMs: 5 })).rejects.toMatchObject({ cause: { code: 'ETIMEOUT' } });
    lookupMock.mockResolvedValue([{ address: '10.0.0.1', family: 4 }]);
    await assertPublicUrlAsync('https://example.com/', 'url').catch((e: Error) => expect(e.cause).toBeUndefined());
    expect.assertions(6);
  });

  // DTO-PERF-002: a degraded/blackholed resolver must not hang this SSRF gate
  // for the OS's full multi-nameserver-attempt timeout.
  describe('DNS lookup timeout', () => {
    it('rejects (fail closed) when the DNS lookup never settles, within dnsTimeoutMs', async () => {
      lookupMock.mockReturnValue(new Promise(() => {})); // never resolves
      await expect(
        assertPublicUrlAsync('http://slow-resolver.example.test/', 'serverUrl', { dnsTimeoutMs: 20 }),
      ).rejects.toThrow(/serverUrl: host not allowed/);
    });

    it('does not leak resolver-hang detail in the timeout error message', async () => {
      expect.assertions(1);
      lookupMock.mockReturnValue(new Promise(() => {}));
      await assertPublicUrlAsync('http://slow-resolver.example.test/', 'serverUrl', { dnsTimeoutMs: 20 }).catch(
        (e: Error) => {
          expect(e.message).not.toMatch(/slow-resolver|timed out|timeout/i);
        },
      );
    });

    it('still resolves normally when the lookup completes well within the deadline', async () => {
      lookupMock.mockResolvedValue([{ address: '93.184.216.34', family: 4 }]);
      await expect(
        assertPublicUrlAsync('http://fast-resolver.example.test/', 'serverUrl', { dnsTimeoutMs: 20 }),
      ).resolves.toBeUndefined();
    });
  });
});

describe('assertPublicUrlSync', () => {
  it('rejects a literal private IP', () => {
    expect(() => assertPublicUrlSync('http://10.0.0.1/', 'url')).toThrow(/host not allowed/i);
  });

  it('rejects a numeric loopback encoding', () => {
    expect(() => assertPublicUrlSync('http://2130706433/', 'url')).toThrow(/host not allowed/i);
  });

  it('resolves (no throw) for a public literal IP', () => {
    expect(() => assertPublicUrlSync('http://93.184.216.34/', 'url')).not.toThrow();
  });

  // DTO-BUG-015: the sync guard's docstring claims it catches loopback names —
  // the trailing-dot form must be caught too (it was NOT before the fix).
  it('rejects trailing-dot loopback name and numeric loopback forms', () => {
    expect(() => assertPublicUrlSync('http://localhost./', 'url')).toThrow(/host not allowed/i);
    expect(() => assertPublicUrlSync('http://foo.localhost./', 'url')).toThrow(/host not allowed/i);
    expect(() => assertPublicUrlSync('http://127.0.0.1./', 'url')).toThrow(/host not allowed/i);
  });
});

// DTO-SEC-018: assertPublicUrlResolved RETURNS the vetted address(es) so callers
// can socket-pin to a validated IP and close the TOCTOU/DNS-rebinding window.
describe('assertPublicUrlResolved', () => {
  it('returns the normalized literal for a literal-IP URL', async () => {
    await expect(assertPublicUrlResolved('http://93.184.216.34/', 'url')).resolves.toEqual(['93.184.216.34']);
  });

  it('returns every resolved A/AAAA address for a DNS-name URL', async () => {
    lookupMock.mockResolvedValue([
      { address: '93.184.216.34', family: 4 },
      { address: '2606:2800:220:1:248:1893:25c8:1946', family: 6 },
    ]);
    await expect(assertPublicUrlResolved('https://example.com/', 'url')).resolves.toEqual([
      '93.184.216.34',
      '2606:2800:220:1:248:1893:25c8:1946',
    ]);
  });

  it('rejects (never returns) when any resolved address is private', async () => {
    lookupMock.mockResolvedValue([{ address: '10.0.0.1', family: 4 }]);
    await expect(assertPublicUrlResolved('http://rebind.example.test/', 'url')).rejects.toThrow(/host not allowed/i);
  });
});
