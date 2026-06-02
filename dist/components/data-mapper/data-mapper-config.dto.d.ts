import { AiConfigDTO } from './ai-config.dto.js';
import { DynamicFieldDTO } from './dynamic-field.dto.js';
import { FieldMappingDTO } from './field-mapping.dto.js';
import type { SchemaConfigDTO } from './schema-config.dto.js';
/**
 * The vertex-saved config object for a Data Mapper instance.
 * Persisted on `node.data.config` of the saved flow graph.
 *
 * Spec §7. Phase 1 covers `mode === 'manual'`. Phase 2 adds `'ai'` and the
 * `ai?: AiConfigDTO` field; Phase 2 also begins populating `dynamicFields`.
 *
 * Class form (not interface) so svc's FlowGraphValidator can run
 * `validateSync(plainToInstance(DataMapperConfigDTO, node.data.config))`
 * to enforce per-mapping path constraints at the API boundary. Without
 * this, the @Matches decorators on FieldMappingDTO never fire because
 * UpdateFlowDTO.data is @IsObject() and class-validator does not recurse
 * into the FlowGraph.
 */
export declare class DataMapperConfigDTO {
    /** Phase 1: only 'manual'. Phase 2 adds 'ai'. */
    mode: 'manual' | 'ai';
    /**
     * SchemaConfigDTO is still an interface (no validators yet) — left as
     * @IsObject() pending its own class conversion. Path errors in mappings
     * are the security-critical surface; schema shape is operator-tooling.
     */
    source: SchemaConfigDTO;
    target: SchemaConfigDTO;
    /** Manual-mode mappings. Empty in Phase 1 if user has authored nothing. */
    mappings: FieldMappingDTO[];
    /**
     * Phase 2: populated by DynamicFieldDTO entries. Empty in Phase 1 configs
     * is still valid (no min-length constraint).
     */
    dynamicFields: DynamicFieldDTO[];
    /** AI-mode configuration. Required when mode === 'ai'. */
    ai?: AiConfigDTO;
    /** Whether the mapper's `result` output wraps the produced object in an array. */
    outputMode: 'single' | 'wrapInArray';
    /** Mapping-level error mode. Per-line errors aggregate up. */
    errorMode: 'fail' | 'emitEmpty' | 'fallback';
    /** Used when errorMode === 'fallback'. Max 64 KiB serialized JSON. */
    fallbackPayload?: unknown;
    /** When 'byHash', the runtime caches output keyed by hash(input + config). Phase 1 implements. */
    cacheMode: 'always' | 'byHash';
}
