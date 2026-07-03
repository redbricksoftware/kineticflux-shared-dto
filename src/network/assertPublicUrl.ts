import { lookup } from 'node:dns/promises';
import ipaddr from 'ipaddr.js';
import { isBlockedIp } from './isBlockedIp.js';
import { normalizeNumericHost } from './normalizeHost.js';
import { isLoopbackHostname } from './hostnameGuard.js';

const ALLOWED_SCHEMES = new Set(['http:', 'https:']);

// DTO-PERF-002: `dns.lookup` delegates to the OS getaddrinfo, which has no
// per-call timeout — a degraded/blackholed resolver would otherwise hang this
// SSRF gate (called on every outbound-URL validation in svc/runner) for the
// full OS resolver timeout (realistically 15-30s+: ~5s per nameserver x
// attempts x nameservers). Default deadline chosen to comfortably exceed a
// healthy resolver's normal latency while still bounding the worst case.
const DEFAULT_DNS_TIMEOUT_MS = 3000;

export interface PublicUrlOptions {
  allowedSchemes?: ReadonlySet<string>;
  /** default true — reject 'localhost' and *.localhost regardless of resolution */
  rejectLoopbackHostname?: boolean;
  /** DNS lookup deadline in ms for the DNS-name branch of assertPublicUrlAsync. Default 3000. */
  dnsTimeoutMs?: number;
}

/**
 * If `rawUrl` has a bare IPv6 authority (e.g. `http://::1/path`) that `new URL()`
 * rejects, return the same URL with the host wrapped in `[...]`. Returns null when
 * the URL has no scheme separator or the authority is not a bracket-less IPv6 literal.
 *
 * Edge case — `[::1]:80` (bracket + port):
 *   `new URL('http://[::1]:80/path')` IS valid; the bracket form with a port is
 *   accepted by the WHATWG URL parser without hitting this function. This helper
 *   only fires when the brackets are absent entirely (e.g. `http://::1/path`).
 *   The regex matches on 2+ colons, so `host:port` (exactly one colon) is
 *   correctly passed through unchanged. After wrapping, `parsed.hostname` is
 *   `[::1]` — the bracket-stripping in `preflight()` normalizes it to `::1`
 *   before the ipaddr / isBlockedIp check, so the loopback block fires as expected.
 */
function tryBracketIpv6Authority(rawUrl: string): string | null {
  const schemeMatch = /^([a-z][a-z0-9+.-]*:\/\/)([^/?#]*)(.*)$/i.exec(rawUrl);
  if (!schemeMatch) return null;
  const [, scheme, authority, rest] = schemeMatch;
  if (!authority || authority.includes('[')) return null;
  // A bracket-less IPv6 literal contains 2+ colons (vs host:port which has at most 1).
  if ((authority.match(/:/g) ?? []).length < 2) return null;
  if (!ipaddr.isValid(authority)) return null;
  return `${scheme}[${authority}]${rest}`;
}

function preflight(rawUrl: string, field: string, options: PublicUrlOptions): { hostname: string } {
  const allowed = options.allowedSchemes ?? ALLOWED_SCHEMES;
  let parsed: URL;
  try {
    parsed = new URL(rawUrl);
  } catch {
    // `new URL()` rejects a bare (bracket-less) IPv6 authority like `http://::1/`.
    // Retry once with the host wrapped in brackets so loopback/link-local IPv6
    // literals still flow through the blocklist instead of being dropped as "invalid".
    const bracketed = tryBracketIpv6Authority(rawUrl);
    if (bracketed !== null) {
      try {
        parsed = new URL(bracketed);
      } catch {
        throw new Error(`${field}: not a valid URL`);
      }
    } else {
      throw new Error(`${field}: not a valid URL`);
    }
  }
  if (!allowed.has(parsed.protocol)) throw new Error(`${field}: host not allowed`);
  if (parsed.username || parsed.password) throw new Error(`${field}: host not allowed`);

  let hostname = parsed.hostname.toLowerCase();
  // strip IPv6 brackets that URL leaves on .hostname for [::1]
  if (hostname.startsWith('[') && hostname.endsWith(']')) hostname = hostname.slice(1, -1);
  if (options.rejectLoopbackHostname !== false && isLoopbackHostname(hostname)) {
    throw new Error(`${field}: host not allowed`);
  }
  return { hostname: normalizeNumericHost(hostname) };
}

export async function assertPublicUrlAsync(rawUrl: string, field: string, options: PublicUrlOptions = {}): Promise<void> {
  const { hostname } = preflight(rawUrl, field, options);

  // Literal IP (after numeric normalization / IPv6): check directly, no DNS.
  if (ipaddr.isValid(hostname)) {
    if (isBlockedIp(hostname)) throw new Error(`${field}: host not allowed`);
    return;
  }

  // DNS name: resolve ALL addresses and reject if ANY is blocked (rebinding / mixed records).
  // Raced against a deadline (DTO-PERF-002) so a degraded/blackholed resolver
  // cannot hang this SSRF gate for the OS's full (multi-nameserver-attempt)
  // resolver timeout.
  const timeoutMs = options.dnsTimeoutMs ?? DEFAULT_DNS_TIMEOUT_MS;
  let results: Array<{ address: string; family: number }>;
  try {
    results = await Promise.race([
      lookup(hostname, { all: true }),
      new Promise<never>((_resolve, reject) => {
        const timer = setTimeout(() => reject(new Error('DNS lookup timed out')), timeoutMs);
        timer.unref?.();
      }),
    ]);
  } catch {
    // Fail closed: an unresolvable host (ENOTFOUND, etc.) OR a timed-out lookup
    // is rejected in the same generic shape as every other rejection, to avoid
    // leaking whether an internal hostname exists in DNS.
    throw new Error(`${field}: host not allowed`);
  }
  for (const { address } of results) {
    if (isBlockedIp(address)) {
      // Do NOT include hostname or resolved IP — would be an SSRF oracle.
      throw new Error(`${field}: host not allowed`);
    }
  }
}

/** Sync variant — catches literal/numeric IPs and loopback names but cannot resolve DNS (misses rebinding). Use only where async is impossible. */
export function assertPublicUrlSync(rawUrl: string, field: string, options: PublicUrlOptions = {}): void {
  const { hostname } = preflight(rawUrl, field, options);
  if (ipaddr.isValid(hostname) && isBlockedIp(hostname)) {
    throw new Error(`${field}: host not allowed`);
  }
}
