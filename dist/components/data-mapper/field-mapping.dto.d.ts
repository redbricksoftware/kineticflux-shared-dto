import { type TransformStepDTO } from './transform-step.dto.js';
export declare const PATH_REGEX: RegExp;
export declare const PATH_REGEX_MESSAGE = "must be a valid JSONPath like '$' or '$.foo.bar[0]'; array indices must be \u2264 6 digits; segments '__proto__', 'constructor', 'prototype' are forbidden";
/** A path, or one of an array with "[]" at its end: each of its elements. (runner-009-07) */
export declare const SCOPE_REGEX: RegExp;
export declare const SCOPE_REGEX_MESSAGE = "must be '$', or the path of an array like '$.items[]'; array indices must be \u2264 6 digits; segments '__proto__', 'constructor', 'prototype' are forbidden";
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
