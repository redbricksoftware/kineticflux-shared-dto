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
exports.normalizeNumericHost = normalizeNumericHost;
const ipaddr = __importStar(require("ipaddr.js"));
/**
 * Node's `new URL()` does NOT canonicalize numeric IPv4 forms the way browsers do:
 * `http://2130706433/` keeps hostname '2130706433'. dns.lookup() of that string is
 * undefined behavior. Normalize decimal / hex / octal / dotted-mixed numeric hosts to
 * canonical dotted-quad here so the IP blocklist can see them. Returns the original
 * hostname unchanged if it is not a numeric IPv4 form.
 */
function normalizeNumericHost(hostname) {
    // Already a valid textual IP (incl. dotted-quad, IPv6) — leave it.
    if (ipaddr.isValid(hostname))
        return hostname;
    const parts = hostname.split('.');
    // Each part may be decimal, 0x-hex, or 0-prefixed octal. 1..4 parts allowed (a, a.b, a.b.c, a.b.c.d).
    if (parts.length < 1 || parts.length > 4)
        return hostname;
    const nums = [];
    for (const p of parts) {
        if (p === '')
            return hostname;
        let n;
        if (/^0x[0-9a-f]+$/i.test(p))
            n = parseInt(p, 16);
        else if (/^0[0-7]+$/.test(p))
            n = parseInt(p, 8);
        else if (/^[0-9]+$/.test(p))
            n = parseInt(p, 10);
        else
            return hostname; // contains a letter → real DNS name
        if (!Number.isFinite(n) || n < 0)
            return hostname;
        nums.push(n);
    }
    // Fold per the classic inet_aton rules: the LAST part absorbs all remaining low bytes.
    // Range-guard every part: each NON-final part must be a single byte (< 256), and the
    // FINAL part must fit the remaining byte-width. Out-of-range garbage (e.g.
    // '256.256.256.256', '999999999999') is left UNCHANGED so it falls through to DNS /
    // rejection rather than being folded into a plausible (and possibly public) IP.
    const last = nums.length - 1;
    for (let i = 0; i < last; i++) {
        if (nums[i] > 0xff)
            return hostname;
    }
    const finalMax = [0xffffffff, 0xffffff, 0xffff, 0xff][last]; // by part count: 1→2^32, 2→2^24, 3→2^16, 4→2^8
    if (nums[last] > finalMax)
        return hostname;
    let value;
    switch (nums.length) {
        case 1:
            value = nums[0];
            break;
        case 2:
            value = (nums[0] << 24) | nums[1];
            break;
        case 3:
            value = (nums[0] << 24) | (nums[1] << 16) | nums[2];
            break;
        case 4:
            value = (nums[0] << 24) | (nums[1] << 16) | (nums[2] << 8) | nums[3];
            break;
        default: return hostname;
    }
    const u = value >>> 0;
    const dotted = `${(u >>> 24) & 0xff}.${(u >>> 16) & 0xff}.${(u >>> 8) & 0xff}.${u & 0xff}`;
    return ipaddr.isValid(dotted) ? dotted : hostname;
}
