/**
 * Whether a plain input holds a credential, by its name: the `verifyToken` of a trigger does, `pageToken` and
 * `projectKey` do not. Such a value must not get into a template or to a model (runner-202-01).
 * One rule for svc and web. It is for names that a manifest declares. For names inside a value,
 * which come from anywhere, see `isSensitiveNestedKey`.
 */
/** Whether an input that a manifest declares under this name holds a credential. */
export declare function isCredentialName(name: string): boolean;
/** Whether the value of such an input is a credential, and not a variable or an expression. */
export declare function holdsWrittenCredential(name: string, value: unknown): boolean;
