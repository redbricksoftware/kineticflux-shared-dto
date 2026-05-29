import type { TransformStepDTO } from './transform-step.dto.js';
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
