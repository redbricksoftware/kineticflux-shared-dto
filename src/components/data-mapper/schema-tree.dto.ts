// shared-dto/src/components/data-mapper/schema-tree.dto.ts

export type SchemaScalarType = 'string' | 'number' | 'boolean' | 'null';

/**
 * Recursive description of a JSON shape used by the Data Mapper for both the
 * source (after inference from a sample / swagger / manual edit) and the
 * target (always manually authored in Phase 1).
 *
 * Discriminated by `kind`. Exhaustive switch over kind is required at every
 * call site.
 *
 * Spec §7
 */
export type SchemaTreeDTO =
  | SchemaTreeObjectDTO
  | SchemaTreeArrayDTO
  | SchemaTreeScalarDTO;

export interface SchemaTreeObjectDTO {
  kind: 'object';
  fields: Record<string, SchemaTreeDTO>;
  optional: boolean;
}

export interface SchemaTreeArrayDTO {
  kind: 'array';
  element: SchemaTreeDTO;
  optional: boolean;
}

export interface SchemaTreeScalarDTO {
  kind: 'scalar';
  scalarType: SchemaScalarType;
  optional: boolean;
}
