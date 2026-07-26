/**
 * Dot-separated, outer→inner loop iteration indices — e.g. `'2.0.7'` means
 * iteration 7 of the innermost loop, inside iteration 0 of its parent, inside
 * iteration 2 of the outermost. A single `'3'` is a non-nested loop's
 * iteration 3.
 *
 * Shared by `CreateVertexPayloadDTO`, `FlowRunVertexResult.loopIterationPath`
 * and the RunEvent loop fields so all three writers validate identically.
 */
export declare const LOOP_ITERATION_PATH_PATTERN: RegExp;
/**
 * Hard cap on a serialized `loopIterationPath`, in characters.
 *
 * 256 chars is roughly 85 nesting levels — unreachable in practice (the
 * executor would exhaust itself long before), so this is a bound on malformed
 * or hostile input rather than a limit real flows can hit.
 *
 * Exported because svc must apply the SAME cap to run-events read off the Redis
 * stream, which never pass through `CreateVertexPayloadDTO`'s decorators. It
 * previously hand-mirrored the literal 256, which is exactly the kind of
 * duplicated constant that drifts.
 */
export declare const LOOP_ITERATION_PATH_MAX_LENGTH = 256;
export declare class CreateVertexPayloadDTO {
    vertexId: string;
    iterationIndex: number | null;
    /**
     * Dot-separated outer→inner loop iteration indices (e.g. `'2.0.7'`); null /
     * absent for non-loop vertices.
     *
     * This is the discriminator component of the Run Audit per-vertex upsert key.
     * `iterationIndex` cannot serve that role: it carries only the INNERMOST
     * loop's index, so under nested loops the same (flowRunId, vertexId,
     * iterationIndex) triple recurs on every outer iteration and the writers
     * collapse distinct iterations onto one row. The path is injective for
     * arbitrary nesting depth, so it separates them.
     *
     * `iterationIndex` STAYS — it remains web's display value next to
     * `iterationTotal`. This field is additive, not a replacement.
     */
    loopIterationPath?: string | null;
    inputPayload?: Record<string, unknown> | null;
    outputPayload?: Record<string, unknown> | null;
}
