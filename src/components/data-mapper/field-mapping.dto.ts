// shared-dto/src/components/data-mapper/field-mapping.dto.ts

import type { TransformStepDTO } from './transform-step.dto';

/**
 * One drag-line mapping: source path → target path with an optional ordered
 * chain of transforms. Phase 1 only uses scope === '$' (root). Phase 2's
 * nested-array drill-in introduces scope values like '$.lineItems[]'.
 *
 * Spec §7
 */
export interface FieldMappingDTO {
  /** Stable client-generated id used by the canvas to anchor the line. */
  id: string;
  /** JSONPath relative to scope. Phase 1 only supports plain dotted paths and bracketed indices: $.foo, $.foo.bar, $.lineItems[0].sku */
  scope: string;
  sourcePath: string;
  targetPath: string;
  /** Run in declared order. [] = direct copy. */
  transforms: TransformStepDTO[];
}
