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
/**
 * Stable, locally-scoped hash for a vertex's configuration. Used by the
 * partial-run reuse cache to decide whether a vertex's prior output is
 * still semantically valid.
 *
 * Hash inputs:
 * - componentId
 * - manifestVersion
 * - vertex.data with UI-only fields stripped, deeply key-sorted
 * - incoming edges sorted by (toInputName, fromVertexId, fromOutputName)
 *
 * Local hash only — transitive invalidation (an upstream config change
 * forcing this vertex to re-execute) is computed at lookup time by the
 * caller, not by recursive hashing.
 *
 * Pure. No IO. Identical input → identical output across processes.
 */
export declare function computeVertexConfigHash(vertex: VertexInput, incomingEdges: readonly IncomingEdge[]): string;
export {};
