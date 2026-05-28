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
exports.isBlockedIp = isBlockedIp;
const ipaddr = __importStar(require("ipaddr.js"));
const BLOCKED_RANGES_V4 = [
    '0.0.0.0/8', '10.0.0.0/8', '100.64.0.0/10', '127.0.0.0/8',
    '169.254.0.0/16', '172.16.0.0/12', '192.0.0.0/24', '192.0.2.0/24',
    '192.168.0.0/16', '198.18.0.0/15', '198.51.100.0/24', '203.0.113.0/24',
    '224.0.0.0/4', '240.0.0.0/4', '255.255.255.255/32',
];
const BLOCKED_RANGES_V6 = [
    '::/128', '::1/128', '::ffff:0:0/96', 'fe80::/10', 'fc00::/7', 'ff00::/8',
];
/** Parse the CIDR strings once at module load — fails loudly here if a range is mistyped. */
function parseCidrs(cidrs) {
    return cidrs.map((cidr) => {
        const [base, prefix] = cidr.split('/');
        return [ipaddr.parse(base), Number(prefix)];
    });
}
const PARSED_RANGES_V4 = parseCidrs(BLOCKED_RANGES_V4);
const PARSED_RANGES_V6 = parseCidrs(BLOCKED_RANGES_V6);
function isBlockedIp(addressLiteral) {
    let parsed;
    try {
        parsed = ipaddr.parse(addressLiteral);
    }
    catch {
        return true; // unparseable → treat as blocked (fail closed)
    }
    // Collapse IPv4-mapped IPv6 to its v4 form so v4 ranges apply.
    if (parsed.kind() === 'ipv6' && parsed.isIPv4MappedAddress()) {
        parsed = parsed.toIPv4Address();
    }
    const ranges = parsed.kind() === 'ipv4' ? PARSED_RANGES_V4 : PARSED_RANGES_V6;
    for (const [baseParsed, prefix] of ranges) {
        if (baseParsed.kind() !== parsed.kind())
            continue;
        if (parsed.match(baseParsed, prefix))
            return true;
    }
    return false;
}
