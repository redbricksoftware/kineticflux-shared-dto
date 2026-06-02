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
 */
export declare const PATH_REGEX: RegExp;
export declare const PATH_REGEX_MESSAGE = "must be a valid JSONPath like '$' or '$.foo.bar[0]'; segments '__proto__', 'constructor', 'prototype' are forbidden";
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
