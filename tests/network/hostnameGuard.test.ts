import { isLiteralHostBlocked, isLoopbackHostname } from '../../src/network/hostnameGuard.js';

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
});
