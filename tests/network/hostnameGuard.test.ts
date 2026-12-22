import { isLiteralHostBlocked, isLoopbackHostname, stripTrailingDots } from '../../src/network/hostnameGuard.js';

describe('isLoopbackHostname', () => {
  it('matches localhost and its subdomain/alias forms', () => {
    expect(isLoopbackHostname('localhost')).toBe(true);
    expect(isLoopbackHostname('foo.localhost')).toBe(true);
    expect(isLoopbackHostname('localhost.localdomain')).toBe(true);
  });

  it('does not match an unrelated hostname', () => {
    expect(isLoopbackHostname('example.com')).toBe(false);
    expect(isLoopbackHostname('notlocalhost')).toBe(false);
  });

  // DTO-BUG-015: the FQDN-root trailing-dot form must classify identically.
  it('matches the trailing-dot (FQDN-root) loopback forms', () => {
    expect(isLoopbackHostname('localhost.')).toBe(true);
    expect(isLoopbackHostname('localhost..')).toBe(true);
    expect(isLoopbackHostname('foo.localhost.')).toBe(true);
    expect(isLoopbackHostname('localhost.localdomain.')).toBe(true);
  });
});

describe('stripTrailingDots', () => {
  it('removes one or more trailing dots and leaves the rest untouched', () => {
    expect(stripTrailingDots('localhost.')).toBe('localhost');
    expect(stripTrailingDots('a.b.c..')).toBe('a.b.c');
    expect(stripTrailingDots('example.com')).toBe('example.com');
    expect(stripTrailingDots('127.0.0.1')).toBe('127.0.0.1');
  });
});

describe('isLiteralHostBlocked', () => {
  it('blocks the loopback hostname family', () => {
    expect(isLiteralHostBlocked('localhost')).toBe(true);
    expect(isLiteralHostBlocked('a.localhost')).toBe(true);
  });

  it('blocks literal private/loopback IPs', () => {
    expect(isLiteralHostBlocked('127.0.0.1')).toBe(true);
    expect(isLiteralHostBlocked('10.0.0.1')).toBe(true);
    expect(isLiteralHostBlocked('169.254.169.254')).toBe(true);
  });

  it('blocks numeric-encoded (decimal/hex/octal/dotted-mixed) loopback IPs', () => {
    expect(isLiteralHostBlocked('2130706433')).toBe(true);
    expect(isLiteralHostBlocked('0x7f000001')).toBe(true);
    expect(isLiteralHostBlocked('0177.0.0.1')).toBe(true);
    expect(isLiteralHostBlocked('127.1')).toBe(true);
  });

  it('does not block a public DNS name or public IP', () => {
    expect(isLiteralHostBlocked('example.com')).toBe(false);
    expect(isLiteralHostBlocked('93.184.216.34')).toBe(false);
  });

  // DTO-BUG-015: trailing-dot FQDN-root forms must not bypass the guard.
  it('blocks trailing-dot loopback name and literal-IP forms', () => {
    expect(isLiteralHostBlocked('localhost.')).toBe(true);
    expect(isLiteralHostBlocked('foo.localhost.')).toBe(true);
    expect(isLiteralHostBlocked('127.0.0.1.')).toBe(true);
    expect(isLiteralHostBlocked('10.0.0.1.')).toBe(true);
  });
});

describe('stripTrailingDots on hostile input', () => {
  it('takes linear time on a long run of dots that is not at the end', () => {
    const host = `a${'.'.repeat(250_000)}com`;
    const start = performance.now();
    expect(stripTrailingDots(host)).toBe(host);
    expect(stripTrailingDots(`a${'.'.repeat(250_000)}`)).toBe('a');
    expect(stripTrailingDots('...')).toBe('');
    // Quadratic code needs tens of seconds, linear code a few milliseconds.
    expect(performance.now() - start).toBeLessThan(2_000);
  });
});
