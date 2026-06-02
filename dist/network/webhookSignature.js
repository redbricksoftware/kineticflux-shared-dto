import { createHash, createHmac, timingSafeEqual } from 'node:crypto';
export function signWebhookBody(body, secret) {
    if (!secret)
        throw new Error('signWebhookBody: secret must not be empty');
    const hex = createHmac('sha256', secret).update(body, 'utf8').digest('hex');
    return `sha256=${hex}`;
}
export function verifyWebhookSignature(body, header, secret) {
    if (!secret || !header)
        return false; // fail closed — empty secret already guarded here
    const expected = signWebhookBody(body, secret);
    // Double-HMAC / hash-then-compare: reduce both sides to fixed 32-byte SHA-256 digests so
    // timingSafeEqual never receives unequal-length buffers (which would throw) and there is
    // no length-dependent early return that leaks timing information about the expected value.
    const a = createHash('sha256').update(header).digest();
    const b = createHash('sha256').update(expected).digest();
    return timingSafeEqual(a, b);
}
/** Accepts ISO-8601 datetime OR a unix-epoch-seconds integer string. Returns epoch ms, or null. */
export function parseWebhookTimestamp(raw) {
    if (/^\d{9,11}$/.test(raw.trim())) {
        const secs = Number(raw.trim());
        return Number.isFinite(secs) ? secs * 1000 : null;
    }
    const ms = Date.parse(raw);
    return Number.isNaN(ms) ? null : ms;
}
