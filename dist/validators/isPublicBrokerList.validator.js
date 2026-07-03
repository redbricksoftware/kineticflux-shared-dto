import { registerDecorator } from 'class-validator';
import { isLiteralHostBlocked } from '../network/hostnameGuard.js';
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
export function IsPublicBrokerList(opts) {
    return (object, propertyName) => registerDecorator({
        name: 'isPublicBrokerList',
        target: object.constructor,
        propertyName,
        options: opts,
        validator: {
            validate(v) {
                if (typeof v !== 'string' || v.trim().length === 0)
                    return false;
                const tokens = v.split(',').map((t) => t.trim());
                if (tokens.length === 0)
                    return false;
                for (const token of tokens) {
                    if (token.length === 0)
                        return false;
                    // Split host:port at the LAST colon so bracketed IPv6 survives.
                    const lastColon = token.lastIndexOf(':');
                    if (lastColon <= 0 || lastColon === token.length - 1)
                        return false;
                    const rawHost = token.slice(0, lastColon);
                    const portStr = token.slice(lastColon + 1);
                    // Port must be a valid TCP port.
                    if (!/^\d{1,5}$/.test(portStr))
                        return false;
                    const port = Number.parseInt(portStr, 10);
                    if (port < 1 || port > 65535)
                        return false;
                    // Strip IPv6 brackets, if present.
                    let host = rawHost.toLowerCase();
                    if (host.startsWith('[') && host.endsWith(']')) {
                        host = host.slice(1, -1);
                    }
                    if (host.length === 0)
                        return false;
                    // Reject the loopback hostname and any literal IP in the
                    // blocklist — including numeric-encoded (decimal/hex/octal)
                    // forms, which are not canonicalized by anything upstream.
                    if (isLiteralHostBlocked(host))
                        return false;
                }
                return true;
            },
            defaultMessage() {
                return `${propertyName}: must be a comma-separated list of host:port pairs with publicly-reachable hosts (no private/loopback/metadata IPs)`;
            },
        },
    });
}
