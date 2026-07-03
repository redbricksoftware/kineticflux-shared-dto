import { ValidationOptions } from 'class-validator';
/**
 * DTO-layer SSRF guard for comma-separated `host:port` broker lists
 * (e.g. Kafka `brokers`). Mirrors `IsPublicUrl` but for the bare
 * `host:port,host:port` format that has no URL scheme to parse.
 *
 * For each comma-separated token it:
 *   1. Splits off the trailing `:port` (the LAST colon, so IPv6 literals in
 *      brackets like `[::1]:9092` still parse correctly).
 *   2. Rejects the whole value if a token has no parseable `host:port` shape,
 *      or the port is not a valid TCP port (1-65535).
 *   3. Rejects the loopback hostname ('localhost' et al.) and any literal IP
 *      (v4, v6 inside brackets, or a decimal/hex/octal numeric encoding of
 *      either) that falls in `isBlockedIp`'s private/loopback/link-local/IMDS
 *      blocklist.
 *
 * This is SYNCHRONOUS — like `IsPublicUrl` it blocks only literal IPs, not DNS
 * names that resolve to private space. Runtime egress must still re-check at
 * connect time for full DNS-rebinding protection.
 *
 * Audit ref: shared-dto-12 (2026-06-04 review).
 */
export declare function IsPublicBrokerList(opts?: ValidationOptions): (object: object, propertyName: string) => void;
