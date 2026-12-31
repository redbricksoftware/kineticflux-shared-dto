export { changesOneRow, mayApplyInPart, repeatSafetyOfSql } from './sqlRepeatSafety.js';
/**
 * May a step be repeated automatically?
 *
 * THE RULE: a write whose outcome is unknown (timeout, connection lost after
 * sending, 5xx, abort) is never repeated, unless the vendor call carries an
 * idempotency key that is the same in every attempt, or the operation is
 * idempotent by nature. A failure that surely happened before anything was
 * applied can be repeated.
 *
 * This is the only place that decides it, for the per-step "Retry On Fail"
 * option and for the retry of a whole run. A connector's own `retryable` flag
 * says something else: whether the failure is likely to go away.
 */
/**
 * What a second build() with the same inputs in the same run does:
 *  - `read-only`: nothing outside the run changes, however often it runs.
 *  - `idempotent`: it writes, but a repeat changes nothing further. Either the
 *    operation is so by nature (set, replace, delete, upsert by key), or the call
 *    carries `runIdempotencyKey(ctx)` and the vendor documents the key.
 *  - `idempotent-for-minutes`: the same, but the vendor forgets the key after some
 *    minutes, or does not say when. "Retry On Fail" repeats within seconds and may;
 *    the retry of a run can come much later and may not.
 *  - `unsafe`: it may write a second time (send, create, append, charge a customer).
 */
export type RepeatSafety = 'read-only' | 'idempotent' | 'idempotent-for-minutes' | 'unsafe';
/** A fixed answer, or one that depends on the inputs (an HTTP method, a SQL statement). */
export type RepeatSafetyDeclaration = RepeatSafety | ((inputs: Record<string, unknown>) => RepeatSafety);
/** Undeclared, or anything but a known answer, counts as `unsafe`: that may cost a retry, never a duplicate. */
export declare function resolveRepeatSafety(declared: RepeatSafetyDeclaration | undefined, inputs: unknown): RepeatSafety;
/** The answer for a request whose only description is its HTTP method (RFC 9110 §9.2). */
export declare function repeatSafetyOfHttpMethod(method: unknown): RepeatSafety;
/** The same for a request whose query and headers are known, too. One that names another method, which writes, is `unsafe`. */
export declare function repeatSafetyOfHttpRequest(method: unknown, { url, headers }: HttpRequestMeta): RepeatSafety;
/**
 * The answer for a raw request to a vendor's API. PUT counts as unsafe here: at
 * several vendors it creates, comments or mails again (Xero PUT /Invoices, Zendesk
 * ticket comments, DocuSign resend_envelope).
 */
export declare function repeatSafetyOfVendorRequest(inputs: Record<string, unknown>): RepeatSafety;
/** What is known of a request besides its method. */
export interface HttpRequestMeta {
    url: string;
    headers?: Headers | Array<[string, string]> | Record<string, string | undefined> | undefined;
}
