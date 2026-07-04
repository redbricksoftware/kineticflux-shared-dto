interface VertexInput {
    componentId: string;
    /** Accepts string or number; normalised to string before hashing so `1` and `'1'` produce identical hashes. */
    manifestVersion: string | number;
    data: Record<string, unknown>;
}
interface IncomingEdge {
    fromVertexId: string;
    fromOutputName: string;
    toInputName: string;
}
export declare function computeVertexConfigHash(vertex: VertexInput, incomingEdges: readonly IncomingEdge[]): string;
/**
 * Thrown by {@link computeVertexConfigHash} when the vertex config cannot be
 * hashed deterministically: it nests deeper than {@link MAX_HASH_DEPTH}
 * (DTO-SEC-022 — bounds a crafted deeply-nested `vertex.data` that would
 * otherwise overflow the call stack with a bare RangeError) or contains a
 * circular reference (DTO-BUG-018 — jsonb data cannot be circular, but the
 * signature accepts in-memory graphs). Callers can catch this typed error
 * instead of an opaque RangeError.
 */
export declare class VertexConfigHashError extends Error {
    constructor(message: string);
}
/** Max object/array nesting hashed before throwing VertexConfigHashError (DTO-SEC-022). */
export declare const MAX_HASH_DEPTH = 512;
export {};
