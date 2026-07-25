import type { TransformStepDTO } from './transform-step.dto.js';
/**
 * One drag-line mapping: source path → target path with an optional ordered
 * chain of transforms. Phase 1 only uses scope === '$' (root). Phase 2's
 * nested-array drill-in introduces scope values like '$.lineItems[]'.
 *
 * targetPath / sourcePath / scope grammar (Phase 1):
 *   $                       (root only)
 *   $.<key>(.<key>|[<n>])*  (dotted keys + bracketed indices)
 *
 * Forbidden key segments: __proto__, constructor, prototype — these can
 * pollute Object.prototype in the runner's shared worker process. The runner
 * also rejects them at parse time (defense in depth).
 *
 * Note: TransformStepDTO is a discriminated union of interfaces, so transforms
 * is validated as a plain array here. Per-step shape is validated by the
 * runner against the op's expected args at save and run time.
 *
 * Spec §7
 *
 * RUN-SEC-017 (shared-dto half): bracketed indices are bounded to ≤6 digits
 * (max 999999) so a saved path like '$.x[2000000000]' is rejected at the DTO
 * edge — a 10-digit index would otherwise grow an array to ~16GB and OOM a
 * shared worker (jsonPathWrite in the runner's data-mapper). This is
 * defense-in-depth, not the functional fix: the runner already hard-caps
 * array growth at write time (MAX_ARRAY_INDEX=10_000,
 * src/components/data-mapper/jsonPath.ts). The 6-digit bound is deliberately
 * generous headroom above that runtime cap so no legitimate saved mapping is
 * ever rejected here that the runner would still accept.
 */
export declare const PATH_REGEX: RegExp;
export declare const PATH_REGEX_MESSAGE = "must be a valid JSONPath like '$' or '$.foo.bar[0]'; array indices must be \u2264 6 digits; segments '__proto__', 'constructor', 'prototype' are forbidden";
export declare class FieldMappingDTO {
    /** Stable client-generated id used by the canvas to anchor the line. */
    id: string;
    /** JSONPath relative to which sourcePath/targetPath are resolved. Phase 1: '$'. */
    scope: string;
    sourcePath: string;
    targetPath: string;
    /** Run in declared order. [] = direct copy. */
    transforms: TransformStepDTO[];
}
