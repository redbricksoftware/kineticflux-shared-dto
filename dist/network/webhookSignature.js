"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.signWebhookBody = signWebhookBody;
exports.verifyWebhookSignature = verifyWebhookSignature;
exports.parseWebhookTimestamp = parseWebhookTimestamp;
const node_crypto_1 = require("node:crypto");
function signWebhookBody(body, secret) {
    if (!secret)
        throw new Error('signWebhookBody: secret must not be empty');
    const hex = (0, node_crypto_1.createHmac)('sha256', secret).update(body, 'utf8').digest('hex');
    return `sha256=${hex}`;
}
function verifyWebhookSignature(body, header, secret) {
    if (!secret || !header)
        return false; // fail closed
    const expected = (() => {
        try {
            return signWebhookBody(body, secret);
        }
        catch {
            return '';
        }
    })();
    if (!expected)
        return false;
    const a = Buffer.from(header);
    const b = Buffer.from(expected);
    if (a.length !== b.length)
        return false;
    return (0, node_crypto_1.timingSafeEqual)(a, b);
}
/** Accepts ISO-8601 datetime OR a unix-epoch-seconds integer string. Returns epoch ms, or null. */
function parseWebhookTimestamp(raw) {
    if (/^\d{9,11}$/.test(raw.trim())) {
        const secs = Number(raw.trim());
        return Number.isFinite(secs) ? secs * 1000 : null;
    }
    const ms = Date.parse(raw);
    return Number.isNaN(ms) ? null : ms;
}
