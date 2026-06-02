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
