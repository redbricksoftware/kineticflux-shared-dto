// shared-dto/src/components/data-mapper/schema-config.dto.ts

import type { SchemaTreeDTO } from './schema-tree.dto';

export type SchemaConfigDTO =
  | SchemaConfigSampleDTO
  | SchemaConfigSwaggerDTO
  | SchemaConfigManualDTO;

/** Source side: user pasted a sample JSON (single record OR array of records). */
export interface SchemaConfigSampleDTO {
  kind: 'sample';
  /** The full pasted JSON, used both for inference and as the preview record(s). */
  data: unknown;
  inferred: SchemaTreeDTO;
}

/** Source side: user imported an OpenAPI spec, picked path+method+status. */
export interface SchemaConfigSwaggerDTO {
  kind: 'swagger';
  /** Pasted YAML/JSON of the OpenAPI document. Stored verbatim for re-inspection. */
  spec: string;
  path: string;
  method: string;
  status: string;
  inferred: SchemaTreeDTO;
}

/** Target side (Phase 1) OR source side hand-authored without a sample. */
export interface SchemaConfigManualDTO {
  kind: 'manual';
  inferred: SchemaTreeDTO;
}
