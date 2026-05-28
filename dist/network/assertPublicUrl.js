"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.assertPublicUrlAsync = assertPublicUrlAsync;
exports.assertPublicUrlSync = assertPublicUrlSync;
const dnsPromises = __importStar(require("node:dns/promises"));
const ipaddr = __importStar(require("ipaddr.js"));
const isBlockedIp_1 = require("./isBlockedIp");
const normalizeHost_1 = require("./normalizeHost");
const ALLOWED_SCHEMES = new Set(['http:', 'https:']);
/**
 * If `rawUrl` has a bare IPv6 authority (e.g. `http://::1/path`) that `new URL()`
 * rejects, return the same URL with the host wrapped in `[...]`. Returns null when
 * the URL has no scheme separator or the authority is not a bracket-less IPv6 literal.
 */
function tryBracketIpv6Authority(rawUrl) {
    const schemeMatch = /^([a-z][a-z0-9+.-]*:\/\/)([^/?#]*)(.*)$/i.exec(rawUrl);
    if (!schemeMatch)
        return null;
    const [, scheme, authority, rest] = schemeMatch;
    if (!authority || authority.includes('['))
        return null;
    // A bracket-less IPv6 literal contains 2+ colons (vs host:port which has at most 1).
    if ((authority.match(/:/g) ?? []).length < 2)
        return null;
    if (!ipaddr.isValid(authority))
        return null;
    return `${scheme}[${authority}]${rest}`;
}
function preflight(rawUrl, field, options) {
    const allowed = options.allowedSchemes ?? ALLOWED_SCHEMES;
    let parsed;
    try {
        parsed = new URL(rawUrl);
    }
    catch {
        // `new URL()` rejects a bare (bracket-less) IPv6 authority like `http://::1/`.
        // Retry once with the host wrapped in brackets so loopback/link-local IPv6
        // literals still flow through the blocklist instead of being dropped as "invalid".
        const bracketed = tryBracketIpv6Authority(rawUrl);
        if (bracketed !== null) {
            try {
                parsed = new URL(bracketed);
            }
            catch {
                throw new Error(`${field}: not a valid URL`);
            }
        }
        else {
            throw new Error(`${field}: not a valid URL`);
        }
    }
    if (!allowed.has(parsed.protocol))
        throw new Error(`${field}: scheme '${parsed.protocol}' not allowed`);
    if (parsed.username || parsed.password)
        throw new Error(`${field}: URL must not contain embedded credentials`);
    let hostname = parsed.hostname.toLowerCase();
    // strip IPv6 brackets that URL leaves on .hostname for [::1]
    if (hostname.startsWith('[') && hostname.endsWith(']'))
        hostname = hostname.slice(1, -1);
    if (options.rejectLoopbackHostname !== false) {
        if (hostname === 'localhost' || hostname.endsWith('.localhost') || hostname === 'localhost.localdomain') {
            throw new Error(`${field}: hostname '${hostname}' is blocked`);
        }
    }
    return { hostname: (0, normalizeHost_1.normalizeNumericHost)(hostname) };
}
async function assertPublicUrlAsync(rawUrl, field, options = {}) {
    const { hostname } = preflight(rawUrl, field, options);
    // Literal IP (after numeric normalization / IPv6): check directly, no DNS.
    if (ipaddr.isValid(hostname)) {
        if ((0, isBlockedIp_1.isBlockedIp)(hostname))
            throw new Error(`${field}: host '${hostname}' is a blocked IP`);
        return;
    }
    // DNS name: resolve ALL addresses and reject if ANY is blocked (rebinding / mixed records).
    let results;
    try {
        results = await dnsPromises.lookup(hostname, { all: true });
    }
    catch {
        // Fail closed: an unresolvable host (ENOTFOUND, etc.) is rejected in the same
        // `${field}: ...` shape as every other rejection, not surfaced as a raw Node error.
        throw new Error(`${field}: could not resolve hostname '${hostname}'`);
    }
    for (const { address } of results) {
        if ((0, isBlockedIp_1.isBlockedIp)(address)) {
            throw new Error(`${field}: hostname '${hostname}' resolves to blocked IP '${address}'`);
        }
    }
}
/** Sync variant — catches literal/numeric IPs and loopback names but cannot resolve DNS (misses rebinding). Use only where async is impossible. */
function assertPublicUrlSync(rawUrl, field, options = {}) {
    const { hostname } = preflight(rawUrl, field, options);
    if (ipaddr.isValid(hostname) && (0, isBlockedIp_1.isBlockedIp)(hostname)) {
        throw new Error(`${field}: host '${hostname}' is a blocked IP`);
    }
}
