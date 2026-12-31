export { changesOneRow, mayApplyInPart, repeatSafetyOfSql } from './sqlRepeatSafety.js';
const KNOWN = new Set(['read-only', 'idempotent', 'idempotent-for-minutes', 'unsafe']);
/** Undeclared, or anything but a known answer, counts as `unsafe`: that may cost a retry, never a duplicate. */
export function resolveRepeatSafety(declared, inputs) {
    try {
        const answer = typeof declared === 'function' ? declared((inputs ?? {})) : declared;
        return KNOWN.has(answer) ? answer : 'unsafe';
    }
    catch {
        return 'unsafe';
    }
}
/** The answer for a request whose only description is its HTTP method (RFC 9110 §9.2). */
export function repeatSafetyOfHttpMethod(method) {
    switch (typeof method === 'string' ? method.toUpperCase() : undefined) {
        case 'GET':
        case 'HEAD':
        case 'OPTIONS':
        case 'TRACE': return 'read-only';
        case 'PUT':
        case 'DELETE': return 'idempotent';
        default: return 'unsafe';
    }
}
/** Rails, Laravel, Symfony, OData and others take the real method of a request from one of these. */
const METHOD_HEADER = /^x-(?:http-)?method(?:-override)?$/i;
/** The same for a request whose query and headers are known, too. One that names another method, which writes, is `unsafe`. */
export function repeatSafetyOfHttpRequest(method, { url, headers }) {
    const query = /^[^#?]*\?([^#]*)/.exec(url)?.[1] ?? '';
    const pairs = headers instanceof Headers || Array.isArray(headers) ? [...headers] : Object.entries(headers ?? {});
    const named = [
        ...[...new URLSearchParams(query)].filter(([name]) => name.toLowerCase() === '_method'),
        ...pairs.filter(([name]) => METHOD_HEADER.test(name ?? '')),
    ];
    // Without a value it names none.
    return named.every(([, other]) => !other?.trim() || repeatSafetyOfHttpMethod(other.trim()) === 'read-only') ? repeatSafetyOfHttpMethod(method) : 'unsafe';
}
/**
 * The answer for a raw request to a vendor's API. PUT counts as unsafe here: at
 * several vendors it creates, comments or mails again (Xero PUT /Invoices, Zendesk
 * ticket comments, DocuSign resend_envelope).
 */
export function repeatSafetyOfVendorRequest(inputs) {
    const { method = 'GET', queryParams, headers } = inputs;
    if (typeof method === 'string' && method.toUpperCase() === 'PUT')
        return 'unsafe';
    return repeatSafetyOfHttpRequest(method, { url: `?${new URLSearchParams(queryParams).toString()}`, headers });
}
