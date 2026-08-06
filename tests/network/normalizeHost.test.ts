import { normalizeNumericHost } from '../../src/network/normalizeHost.js';

/**
 * These cases are measured, not assumed. Every expectation below was verified
 * against ipaddr.js 2.4.0 (`ipaddr.parse(h).toString()`) and, for the
 * resolver-divergence group, against the OS resolver via `dns.lookup`.
 */
describe('normalizeNumericHost', () => {
  describe('inet_aton encodings fold to canonical dotted-quad', () => {
    // The whole reason this helper exists. Before the fix every one of these
    // returned UNCHANGED, because `ipaddr.isValid()` is TRUE for all of them —
    // ipaddr.js's IPv4 parser implements the inet_aton encodings itself, so the
    // old `if (ipaddr.isValid(hostname)) return hostname` short-circuit matched
    // exactly the inputs the fold existed to handle.
    it.each([
      // hex
      ['0x7f000001', '127.0.0.1'],
      ['0X7F000001', '127.0.0.1'],
      ['0xa000001', '10.0.0.1'],
      ['0xac100001', '172.16.0.1'], // hex RFC-1918
      ['0xa9fea9fe', '169.254.169.254'], // hex IMDS
      // decimal (32-bit)
      ['2130706433', '127.0.0.1'],
      ['3232235777', '192.168.1.1'],
      ['2852039166', '169.254.169.254'], // decimal IMDS
      ['4294967295', '255.255.255.255'],
      // octal
      ['017700000001', '127.0.0.1'],
      ['0177.0.0.1', '127.0.0.1'],
      ['0251.0376.0251.0376', '169.254.169.254'], // octal IMDS
      // dotted-mixed / short forms (last part absorbs the low bytes)
      ['127.1', '127.0.0.1'],
      ['0177.1', '127.0.0.1'],
      ['10.1', '10.0.0.1'],
      ['192.168.257', '192.168.1.1'],
    ])('folds %s -> %s', (input, expected) => {
      expect(normalizeNumericHost(input)).toBe(expected);
    });
  });

  describe('already-canonical IPv4 passes through byte-identical', () => {
    it.each(['127.0.0.1', '8.8.8.8', '10.0.0.1', '169.254.169.254', '0.0.0.0', '255.255.255.255'])(
      'leaves %s unchanged',
      (h) => {
        expect(normalizeNumericHost(h)).toBe(h);
      },
    );
  });

  describe('IPv6 is canonicalized to its RFC 5952 form', () => {
    it.each([
      ['::1', '::1'],
      ['2600::1', '2600::1'],
      ['2600:0:0:0:0:0:0:1', '2600::1'], // long form collapses
      ['FE80::1', 'fe80::1'], // uppercase lowercases
      ['2600::ABCD', '2600::abcd'],
      ['::', '::'],
      ['fe80::1%eth0', 'fe80::1%eth0'], // zone id preserved
    ])('normalizes %s -> %s', (input, expected) => {
      expect(normalizeNumericHost(input)).toBe(expected);
    });
  });

  describe('genuine hostnames pass through unchanged', () => {
    it.each([
      'localhost',
      'localhost.localdomain',
      'example.com',
      'api.stripe.com',
      'foo-bar.co.uk',
      'xn--80ak6aa92e.com',
      'db.internal',
      'a.b',
      '1e3',
      'v1.example.com',
      '',
    ])('leaves %p unchanged', (h) => {
      expect(normalizeNumericHost(h)).toBe(h);
    });
  });

  describe('out-of-range numeric forms are left UNCHANGED, never folded into a plausible IP', () => {
    // Each has a part exceeding its byte-width budget. Folding these would
    // fabricate an address the resolver would never produce; leaving them raw
    // sends them down the DNS path, where the real resolution is blocklisted.
    it.each(['256.256.256.256', '999999999999', '4462739457', '1.2.3.256', '300.1', '0x1.0xffffffff', '1.2.3.4.5'])(
      'leaves %s unchanged',
      (h) => {
        expect(normalizeNumericHost(h)).toBe(h);
      },
    );
  });

  describe('leading-zero decimal forms the OS resolver accepts but ipaddr.js rejects', () => {
    // REGRESSION GUARD. ipaddr.js reads a leading `0` as an octal prefix, so a
    // part containing an 8 or 9 (`00169`, `0192`) fails to parse. getaddrinfo is
    // more permissive and reads it as decimal — measured: `00169.254.169.254`
    // really does resolve to 169.254.169.254 (IMDS) and `0192.168.1.1` to
    // 192.168.1.1. Delegating to the parser ALONE would hand these back raw, and
    // the synchronous literal-IP guards (@IsPublicUrl / @IsPublicBrokerList),
    // which never resolve DNS, would stop blocking a live SSRF target. The
    // hand-rolled fold is kept as a fallback for exactly this class.
    it.each([
      ['00169.254.169.254', '169.254.169.254'],
      ['0192.168.1.1', '192.168.1.1'],
      ['000192.168.0.1', '192.168.0.1'],
      ['0008', '0.0.0.8'],
      ['000999', '0.0.3.231'],
    ])('still folds %s -> %s', (input, expected) => {
      expect(normalizeNumericHost(input)).toBe(expected);
    });
  });
});
