import { assertPublicUrlAsync, assertPublicUrlSync } from '../../src/network/assertPublicUrl';
import { normalizeNumericHost } from '../../src/network/normalizeHost';

describe('normalizeNumericHost range guard', () => {
  it('leaves out-of-range numeric hosts UNCHANGED instead of fabricating an IP', () => {
    // Each of these has a part exceeding its byte-width budget; none may be folded.
    for (const h of ['256.256.256.256', '999999999999', '4462739457', '1.2.3.256', '300.1', '0x1.0xffffffff']) {
      expect(normalizeNumericHost(h)).toBe(h);
    }
  });

  it('leaves legitimate numeric forms untouched (ipaddr.js validates + decodes them downstream)', () => {
    // Every well-formed inet_aton encoding is `ipaddr.isValid`, so the normalizer returns it
    // verbatim and the blocklist (via ipaddr.parse) sees the real address. The fold is a
    // defensive net only; it must never alter a valid input.
    for (const h of ['2130706433', '0x7f000001', '017700000001', '127.1', '168430081']) {
      expect(normalizeNumericHost(h)).toBe(h);
    }
  });
});

describe('assertPublicUrlAsync', () => {
  it('rejects http://169.254.169.254 (IMDS)', async () => {
    await expect(assertPublicUrlAsync('http://169.254.169.254/latest/meta-data/', 'url')).rejects.toThrow(/blocked/i);
  });

  it('rejects rfc-1918 IPs', async () => {
    for (const ip of ['10.0.0.1', '172.16.0.1', '192.168.1.1']) {
      await expect(assertPublicUrlAsync(`http://${ip}/`, 'url')).rejects.toThrow(/blocked/i);
    }
  });

  it('rejects loopback and localhost', async () => {
    for (const h of ['127.0.0.1', '::1', 'localhost']) {
      await expect(assertPublicUrlAsync(`http://${h}/`, 'url')).rejects.toThrow(/blocked/i);
    }
  });

  it('rejects numeric IPv4 encodings that decode to loopback (decimal/hex/octal)', async () => {
    for (const h of ['2130706433', '0x7f000001', '0x7f.0.0.1', '017700000001']) {
      await expect(assertPublicUrlAsync(`http://${h}/`, 'url')).rejects.toThrow(/blocked/i);
    }
  });

  it('rejects IPv4-mapped IPv6 to a private v4', async () => {
    await expect(assertPublicUrlAsync('http://[::ffff:10.0.0.1]/', 'url')).rejects.toThrow(/blocked/i);
  });

  it('rejects public DNS name that resolves to private IP (DNS rebinding)', async () => {
    const dns = await import('node:dns/promises');
    const spy = jest.spyOn(dns, 'lookup').mockResolvedValue([{ address: '10.0.0.1', family: 4 }] as any);
    await expect(assertPublicUrlAsync('http://rebind.example.test/', 'url')).rejects.toThrow(/blocked/i);
    spy.mockRestore();
  });

  it('rejects when ANY resolved address is private (multi-A record)', async () => {
    const dns = await import('node:dns/promises');
    const spy = jest.spyOn(dns, 'lookup').mockResolvedValue([
      { address: '93.184.216.34', family: 4 },
      { address: '127.0.0.1', family: 4 },
    ] as any);
    await expect(assertPublicUrlAsync('http://mixed.example.test/', 'url')).rejects.toThrow(/blocked/i);
    spy.mockRestore();
  });

  it('accepts a regular https URL with a public IP', async () => {
    const dns = await import('node:dns/promises');
    const spy = jest.spyOn(dns, 'lookup').mockResolvedValue([{ address: '93.184.216.34', family: 4 }] as any);
    await expect(assertPublicUrlAsync('https://example.com/', 'url')).resolves.toBeUndefined();
    spy.mockRestore();
  });

  it('rejects unknown schemes', async () => {
    await expect(assertPublicUrlAsync('file:///etc/passwd', 'url')).rejects.toThrow(/scheme/i);
    await expect(assertPublicUrlAsync('javascript:alert(1)', 'url')).rejects.toThrow(/scheme/i);
  });

  it('rejects URLs with embedded credentials', async () => {
    await expect(assertPublicUrlAsync('https://user:pass@example.com/', 'url')).rejects.toThrow(/credentials/i);
  });

  it('rejects bare (bracket-less) IPv6 loopback authority http://::1/', async () => {
    await expect(assertPublicUrlAsync('http://::1/', 'url')).rejects.toThrow(/blocked/i);
  });

  it('rejects an in-range numeric host that folds to a private IP', async () => {
    // 168430081 (decimal, single part, < 2^32) folds to 0x0A0A0A01 = 10.10.10.1 (RFC-1918).
    await expect(assertPublicUrlAsync('http://168430081/', 'url')).rejects.toThrow(/blocked/i);
  });

  it('does NOT fabricate an IP from out-of-range numeric garbage (rejected, never accepted as public)', async () => {
    const dns = await import('node:dns/promises');
    // 4462739457 (> 2^32) and 256.256.256.256 have out-of-range parts. The range-guarded fold
    // leaves them UNCHANGED so they are never synthesized into a plausible (possibly public) IP.
    // They fail closed: either `new URL()` rejects them outright, or they fall through to DNS,
    // which also rejects. Force ENOTFOUND so any DNS-reaching case is hermetic. The contract is
    // simply: REJECT, never resolve to undefined (which would mean "accepted as public").
    const spy = jest.spyOn(dns, 'lookup').mockRejectedValue(Object.assign(new Error('ENOTFOUND'), { code: 'ENOTFOUND' }) as never);
    await expect(assertPublicUrlAsync('http://4462739457/', 'url')).rejects.toThrow();
    await expect(assertPublicUrlAsync('http://256.256.256.256/', 'url')).rejects.toThrow();
    spy.mockRestore();
  });

  it('rethrows DNS resolution failure in the field-scoped shape', async () => {
    const dns = await import('node:dns/promises');
    const spy = jest.spyOn(dns, 'lookup').mockRejectedValue(Object.assign(new Error('ENOTFOUND'), { code: 'ENOTFOUND' }) as never);
    await expect(assertPublicUrlAsync('http://no-such-host.example.test/', 'url')).rejects.toThrow(/url: could not resolve hostname/i);
    spy.mockRestore();
  });

  it('honors a custom allowedSchemes set (permits ftp, still gates http)', async () => {
    const dns = await import('node:dns/promises');
    const spy = jest.spyOn(dns, 'lookup').mockResolvedValue([{ address: '93.184.216.34', family: 4 }] as any);
    const onlyFtp = new Set(['ftp:']);
    await expect(assertPublicUrlAsync('ftp://example.com/', 'url', { allowedSchemes: onlyFtp })).resolves.toBeUndefined();
    await expect(assertPublicUrlAsync('http://example.com/', 'url', { allowedSchemes: onlyFtp })).rejects.toThrow(/scheme/i);
    spy.mockRestore();
  });

  it('allows localhost through preflight when rejectLoopbackHostname is false', async () => {
    const dns = await import('node:dns/promises');
    // Opting out of the loopback-name guard means resolution decides; force a public IP.
    const spy = jest.spyOn(dns, 'lookup').mockResolvedValue([{ address: '93.184.216.34', family: 4 }] as any);
    await expect(assertPublicUrlAsync('http://localhost/', 'url', { rejectLoopbackHostname: false })).resolves.toBeUndefined();
    spy.mockRestore();
  });
});

describe('assertPublicUrlSync', () => {
  it('rejects a literal private IP', () => {
    expect(() => assertPublicUrlSync('http://10.0.0.1/', 'url')).toThrow(/blocked/i);
  });

  it('rejects a numeric loopback encoding', () => {
    expect(() => assertPublicUrlSync('http://2130706433/', 'url')).toThrow(/blocked/i);
  });

  it('resolves (no throw) for a public literal IP', () => {
    expect(() => assertPublicUrlSync('http://93.184.216.34/', 'url')).not.toThrow();
  });
});
