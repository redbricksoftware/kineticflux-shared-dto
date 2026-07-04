import { isBlockedIp } from '../../src/network/isBlockedIp.js';

describe('isBlockedIp — IPv6 NAT64 / 6to4 ranges (H4)', () => {
  it('blocks NAT64-mapped private targets (H4)', () => {
    expect(isBlockedIp('64:ff9b::c0a8:0101')).toBe(true); // -> 192.168.1.1
  });

  it('blocks 6to4-mapped private targets (H4)', () => {
    expect(isBlockedIp('2002:c0a8:0101::')).toBe(true); // -> 192.168.1.1
  });
});

describe('isBlockedIp — existing controls still pass', () => {
  it('blocks IPv4 loopback', () => {
    expect(isBlockedIp('127.0.0.1')).toBe(true);
  });

  it('blocks IPv4 RFC-1918', () => {
    expect(isBlockedIp('10.0.0.1')).toBe(true);
    expect(isBlockedIp('172.16.0.1')).toBe(true);
    expect(isBlockedIp('192.168.1.1')).toBe(true);
  });

  it('blocks IPv4 link-local / IMDS', () => {
    expect(isBlockedIp('169.254.169.254')).toBe(true);
  });

  it('blocks IPv6 loopback', () => {
    expect(isBlockedIp('::1')).toBe(true);
  });

  it('blocks IPv4-mapped IPv6 to a private v4', () => {
    expect(isBlockedIp('::ffff:10.0.0.1')).toBe(true);
    expect(isBlockedIp('::ffff:192.168.1.1')).toBe(true);
  });

  // DTO-BUG-016 / DTO-SEC-019: the deprecated IPv4-COMPATIBLE range (::/96) —
  // `::a.b.c.d`, hex-encoded as `::7f00:1` etc. — is NOT collapsed to v4 by
  // ipaddr.js, so before the `::/96` blocklist entry these passed as public.
  it('blocks IPv4-compatible IPv6 (::/96) private/loopback embeddings', () => {
    expect(isBlockedIp('::7f00:1')).toBe(true); // ::127.0.0.1
    expect(isBlockedIp('::c0a8:1')).toBe(true); // ::192.168.0.1
    expect(isBlockedIp('::127.0.0.1')).toBe(true); // dotted-quad compat form
    expect(isBlockedIp('::a9fe:a9fe')).toBe(true); // ::169.254.169.254 (IMDS)
  });

  it('blocks IPv6 link-local', () => {
    expect(isBlockedIp('fe80::1')).toBe(true);
  });

  it('blocks IPv6 unique-local (fc00::/7)', () => {
    expect(isBlockedIp('fc00::1')).toBe(true);
    expect(isBlockedIp('fd00::1')).toBe(true);
  });

  it('blocks IPv6 multicast', () => {
    expect(isBlockedIp('ff02::1')).toBe(true);
  });

  it('allows a public IPv4', () => {
    expect(isBlockedIp('93.184.216.34')).toBe(false);
  });

  it('allows a public IPv6', () => {
    expect(isBlockedIp('2001:4860:4860::8888')).toBe(false); // Google DNS
  });
});

// DTO-TEST-009: the fail-closed catch branch and roughly half the CIDR
// entries in BLOCKED_RANGES_V4/V6 had no test at all. A regression flipping
// fail-closed to fail-open, or a dropped CIDR entry, would pass the suite
// silently without this coverage.
describe('isBlockedIp — fail-closed on unparseable input', () => {
  it('blocks an unparseable literal', () => {
    expect(isBlockedIp('not-an-ip')).toBe(true);
  });

  it('blocks an empty string', () => {
    expect(isBlockedIp('')).toBe(true);
  });

  it('blocks a malformed dotted-quad', () => {
    expect(isBlockedIp('999.999.999.999')).toBe(true);
  });
});

describe('isBlockedIp — every remaining BLOCKED_RANGES_V4/V6 entry (DTO-TEST-009)', () => {
  it.each([
    ['0.0.0.0/8', '0.0.0.1'],
    ['100.64.0.0/10', '100.64.0.1'], // CGNAT
    ['192.0.0.0/24', '192.0.0.1'],
    ['192.0.2.0/24', '192.0.2.1'], // TEST-NET-1
    ['198.18.0.0/15', '198.18.0.1'], // benchmark
    ['198.51.100.0/24', '198.51.100.1'], // TEST-NET-2
    ['203.0.113.0/24', '203.0.113.1'], // TEST-NET-3
    ['224.0.0.0/4', '224.0.0.1'], // multicast
    ['240.0.0.0/4', '240.0.0.1'], // reserved
    ['255.255.255.255/32', '255.255.255.255'], // broadcast
  ])('blocks %s via representative address %s', (_range, address) => {
    expect(isBlockedIp(address)).toBe(true);
  });

  it.each([
    ['::/128', '::'],
    ['::ffff:0:0/96', '::ffff:0.0.0.1'], // non-collapsed IPv4-mapped form
    ['ff00::/8', 'ff00::1'],
    ['64:ff9b:1::/48', '64:ff9b:1::1'], // NAT64 well-known-only prefix (distinct from the /96)
    ['2002::/16', '2002::1'],
  ])('blocks %s via representative address %s', (_range, address) => {
    expect(isBlockedIp(address)).toBe(true);
  });
});
