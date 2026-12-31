/** Shorter texts are not treated as secrets: they are in too many other words. */
export declare const MIN_SECRET_LENGTH = 6;
/**
 * The texts that must not be saved, and their removal from what is. A loop can add one
 * for every item, so the time to clean a text does not depend on how many there are.
 */
export declare class SecretTexts {
    private readonly asWritten;
    /** For texts in which a secret can be escaped. (runner-231-01) */
    private readonly folded;
    /** Parts of base64 texts that hold a secret. (runner-264-17) */
    private readonly base64;
    /** Too short to look for inside a text: replaced only where one is a whole value. */
    private readonly whole;
    add(secret: string): void;
    /** A secret that somebody has stored, so it is one however short it is. */
    addStored(secret: string): void;
    /** `value` with every secret in its texts replaced, or `value` itself when it has none. */
    redact<T>(value: T): T;
    private redactText;
}
