// shared-dto/src/components/data-mapper/data-mapper-defaults.ts

import type { DataMapperConfigDTO } from './data-mapper-config.dto.js';

/**
 * A minimal, structurally-valid {@link DataMapperConfigDTO} used to seed a
 * freshly-added Data Mapper vertex before the user (canvas modal) or the Assist
 * model has authored real mappings.
 *
 * Why this exists: `node.data.config` on a `core.data-mapper` vertex is required
 * at flow-graph STRUCTURE validation time (svc FlowGraphValidator + the runner
 * component's own `configSchema.parse`). A vertex added without a config is
 * therefore un-persistable — which broke Assist mid-build: it adds the node,
 * then pauses for user input BEFORE it can author the mapping, and the
 * suspend-persist rejected the partial draft with INVALID_COMPONENT_CONFIG.
 * Seeding this valid empty config at add time keeps the draft persistable; the
 * real mappings are filled in later via set_field_value / the canvas modal.
 *
 * Returns a FRESH object every call — never a shared singleton — so a caller
 * that mutates the result (e.g. pushing into `mappings`) can't corrupt the
 * default for the next caller. This is the single source of truth for the shape;
 * web's `EMPTY_DATA_MAPPER_CONFIG` re-exports it.
 */
export function createDefaultDataMapperConfig(): DataMapperConfigDTO {
  return {
    mode: 'manual',
    source: { kind: 'sample', data: null, inferred: { kind: 'object', optional: false, fields: {} } },
    target: { kind: 'manual', inferred: { kind: 'object', optional: false, fields: {} } },
    mappings: [],
    dynamicFields: [],
    outputMode: 'single',
    errorMode: 'fail',
    cacheMode: 'always',
  };
}
