// shared-dto/src/components/data-mapper/field-mapping.dto.ts

import { IsArray, IsString, Matches } from 'class-validator';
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

// Reject paths whose dotted key segments are __proto__ / constructor / prototype.
// Bracketed indices ([0], [42]) are always safe.
export const PATH_REGEX =
  /^\$(\.(?!__proto__\b|constructor\b|prototype\b)[A-Za-z_$][A-Za-z0-9_$]*|\[\d+\])*$/;
export const PATH_REGEX_MESSAGE =
  "must be a valid JSONPath like '$' or '$.foo.bar[0]'; segments '__proto__', 'constructor', 'prototype' are forbidden";

export class FieldMappingDTO {
  /** Stable client-generated id used by the canvas to anchor the line. */
  @IsString()
  id!: string;

  /** JSONPath relative to which sourcePath/targetPath are resolved. Phase 1: '$'. */
  @IsString()
  @Matches(PATH_REGEX, { message: `scope ${PATH_REGEX_MESSAGE}` })
  scope!: string;

  @IsString()
  @Matches(PATH_REGEX, { message: `sourcePath ${PATH_REGEX_MESSAGE}` })
  sourcePath!: string;

  @IsString()
  @Matches(PATH_REGEX, { message: `targetPath ${PATH_REGEX_MESSAGE}` })
  targetPath!: string;

  /** Run in declared order. [] = direct copy. */
  @IsArray()
  transforms!: TransformStepDTO[];
}
