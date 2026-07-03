import ipaddr from 'ipaddr.js';
import { isBlockedIp } from './isBlockedIp.js';
import { normalizeNumericHost } from './normalizeHost.js';

/**
 * True for the loopback hostname forms that are never a valid literal IP (so
 * `isBlockedIp` never sees them): 'localhost', any '*.localhost' subdomain,
 * and the classic '/etc/hosts' alias 'localhost.localdomain'.
 *
 * Callers must pass an already-lowercased hostname with any IPv6 brackets
 * stripped (`[::1]` -> `::1`).
 */
export function isLoopbackHostname(hostname: string): boolean {
  return hostname === 'localhost' || hostname.endsWith('.localhost') || hostname === 'localhost.localdomain';
}

/**
 * Shared hostname-classification core for every SYNCHRONOUS, literal-IP-only
 * SSRF guard in the package (the `@IsPublicUrl` / `@IsPublicBrokerList`
 * class-validator decorators). A hostname is "blocked" if either:
 *   - it is the loopback hostname 'localhost' / '*.localhost' /
 *     'localhost.localdomain' (name-based — `isBlockedIp` cannot see these
 *     since they are not IP literals), or
 *   - it is (or numerically encodes — decimal/hex/octal/dotted-mixed) a
 *     literal IP in isBlockedIp's blocklist (loopback/RFC-1918/link-local/
 *     IMDS/etc).
 *
 * Callers must have already lowercased the hostname and stripped IPv6
 * brackets (`[::1]` -> `::1`) before calling this — same contract as
 * `assertPublicUrl.ts`'s `preflight()`, which this mirrors so the sync
 * decorators and the async runtime guard cannot drift on hostname
 * classification (DTO-BUG-008).
 */
export function isLiteralHostBlocked(hostname: string): boolean {
  if (isLoopbackHostname(hostname)) return true;
  const normalized = normalizeNumericHost(hostname);
  return ipaddr.isValid(normalized) && isBlockedIp(normalized);
}
