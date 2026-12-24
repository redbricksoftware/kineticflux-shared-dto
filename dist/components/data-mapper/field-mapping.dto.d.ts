import { type TransformStepDTO } from './transform-step.dto.js';
/**
 * One drag-line mapping: source path → target path with an optional ordered
 * chain of transforms. Phase 1 only uses scope === '$' (root). Phase 2's
 * nested-array drill-in introduces scope values like '$.lineItems[]'.
 *
 * targetPath / sourcePath / scope grammar (Phase 1):
 *   $                       (root only)
 *   $.<key>(.<key>|[<n>])*  (dotted keys + bracketed indices)
 *   ['<any key>']           (a key that is no identifier, see dataPath.ts)
 *
 * Forbidden key segments: __proto__, constructor, prototype — these can
 * pollute Object.prototype in the runner's shared worker process. The runner
 * also rejects them at parse time (defense in depth).
 *
 * Each transform step is validated here by its `kind`. The op-specific contents of
 * `args` are checked only by the runner, at run time.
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
export declare const PATH_REGEX_MESSAGE = "must be a valid JSONPath like '$', '$.foo.bar[0]' or \"$['first-name']\"; array indices must be \u2264 6 digits; segments '__proto__', 'constructor', 'prototype' are forbidden";
/** A path, or one of an array with "[]" at its end: each of its elements. (runner-009-07) */
export declare const SCOPE_REGEX: RegExp;
export declare const SCOPE_REGEX_MESSAGE = "must be '$', or the path of an array like '$.items[]'; array indices must be \u2264 6 digits; segments '__proto__', 'constructor', 'prototype' are forbidden";
/** What a template or a prompt can refer to: a path of the record, or `$dynamic.<name>`. (shared-dto-003-02) */
export declare const FIELD_REF_REGEX: RegExp;
export declare const FIELD_REF_REGEX_MESSAGE = "must be a valid JSONPath like '$', '$.foo.bar[0]' or \"$['first-name']\"; array indices must be \u2264 6 digits; segments '__proto__', 'constructor', 'prototype' are forbidden; or '$dynamic.<name>' for a dynamic field";
/** Many more than a person draws. They keep one config from holding up the worker. (runner-009-02) */
export declare const MAX_MAPPINGS = 1000;
export declare const MAX_TRANSFORMS_PER_MAPPING = 50;
export declare class FieldMappingDTO {
    /** Stable client-generated id used by the canvas to anchor the line. */
    id: string;
    /** JSONPath relative to which sourcePath/targetPath are resolved: '$', or '$.items[]' for each element of an array. */
    scope: string;
    sourcePath: string;
    targetPath: string;
    /** Run in declared order. [] = direct copy. */
    transforms: TransformStepDTO[];
}
