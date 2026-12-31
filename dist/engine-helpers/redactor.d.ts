export declare function redactSecrets(value: string, secretValues?: ReadonlySet<string>): string;
/**
 * Walk every string leaf of a ContentBlock and apply redactSecrets in-place.
 * Mutates the block object. Called once at emit time.
 *
 * WARNING: mutates obj in-place. The emit path now validates BEFORE redacting
 * (so an invalid block throws untouched), but this function must still be safe
 * on cyclic input on its own: a `seen` WeakSet short-circuits any object/array
 * already entered, preventing infinite recursion / stack overflow on a hot path
 * regardless of call order. (audit: content-blocks/emitter.ts:18)
 */
export declare function redactContentBlockSecrets(obj: unknown, opts?: {
    secretValues?: ReadonlySet<string> | undefined;
}, seen?: WeakSet<object>): void;
