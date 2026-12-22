import { LOOP_ITERATION_PATH_MAX_LENGTH, LOOP_ITERATION_PATH_PATTERN } from '../loopIterationPath.js';
export { LOOP_ITERATION_PATH_MAX_LENGTH, LOOP_ITERATION_PATH_PATTERN };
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
