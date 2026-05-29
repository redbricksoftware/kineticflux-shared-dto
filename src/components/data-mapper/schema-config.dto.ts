// shared-dto/src/components/data-mapper/schema-config.dto.ts

import type { SchemaTreeDTO } from './schema-tree.dto.js';

export type SchemaConfigDTO =
  | SchemaConfigSampleDTO
  | SchemaConfigSwaggerDTO
  | SchemaConfigManualDTO
  | SchemaConfigUpstreamDTO;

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

/**
 * Source side: bound to the upstream vertex wired into this Data Mapper's
 * `source` input. `inferred` and `data` are cached snapshots of the upstream
 * vertex's most recent output, refreshed every time the modal opens (and
 * again whenever the canvas reports a fresh flow run finished SUCCEEDED
 * while the modal is open).
 *
 * `vertexId`+`outputName` is the binding to the upstream output handle.
 * Persisted so a later modal open can re-fetch independently of whether the
 * edge is still wired — the canvas auto-flips on edge-add but does NOT flip
 * back on edge-remove (cached schema survives a re-wire).
 *
 * `capturedFromRunId` and `capturedAt` are display-only (status banner).
 */
export interface SchemaConfigUpstreamDTO {
  kind: 'upstream';
  vertexId: string;
  outputName: string;
  inferred: SchemaTreeDTO;
  data: unknown;
  capturedFromRunId: string | null;
  capturedAt: string | null;
}
