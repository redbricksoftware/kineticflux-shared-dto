import * as ipaddr from 'ipaddr.js';

const BLOCKED_RANGES_V4 = [
  '0.0.0.0/8', '10.0.0.0/8', '100.64.0.0/10', '127.0.0.0/8',
  '169.254.0.0/16', '172.16.0.0/12', '192.0.0.0/24', '192.0.2.0/24',
  '192.168.0.0/16', '198.18.0.0/15', '198.51.100.0/24', '203.0.113.0/24',
  '224.0.0.0/4', '240.0.0.0/4', '255.255.255.255/32',
];
const BLOCKED_RANGES_V6 = [
  '::/128', '::1/128', '::ffff:0:0/96', 'fe80::/10', 'fc00::/7', 'ff00::/8',
];

export function isBlockedIp(addressLiteral: string): boolean {
  let parsed: ipaddr.IPv4 | ipaddr.IPv6;
  try {
    parsed = ipaddr.parse(addressLiteral);
  } catch {
    return true; // unparseable → treat as blocked (fail closed)
  }
  // Collapse IPv4-mapped IPv6 to its v4 form so v4 ranges apply.
  if (parsed.kind() === 'ipv6' && (parsed as ipaddr.IPv6).isIPv4MappedAddress()) {
    parsed = (parsed as ipaddr.IPv6).toIPv4Address();
  }
  const ranges = parsed.kind() === 'ipv4' ? BLOCKED_RANGES_V4 : BLOCKED_RANGES_V6;
  for (const cidr of ranges) {
    const [base, prefix] = cidr.split('/');
    const baseParsed = ipaddr.parse(base);
    if (baseParsed.kind() !== parsed.kind()) continue;
    if (parsed.match(baseParsed as never, Number(prefix))) return true;
  }
  return false;
}
