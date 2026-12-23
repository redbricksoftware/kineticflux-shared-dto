// shared-dto/src/components/data-mapper/data-mapper-config.dto.ts

import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { ArrayMaxSize, IsArray, IsIn, IsNotEmpty, IsObject, IsOptional, ValidateIf, ValidateNested } from 'class-validator';
import { MaxJsonSize } from '../../shared/validators/maxJsonSize.validator.js';
import { AiConfigDTO } from './ai-config.dto.js';
import { DynamicFieldDTO } from './dynamic-field.dto.js';
import { FieldMappingDTO, MAX_MAPPINGS } from './field-mapping.dto.js';
import type { SchemaConfigDTO } from './schema-config.dto.js';

const MAX_DYNAMIC_FIELDS = 200;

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
export class DataMapperConfigDTO {
  /** Phase 1: only 'manual'. Phase 2 adds 'ai'. */
  @IsIn(['manual', 'ai'])
  mode!: 'manual' | 'ai';

  /**
   * SchemaConfigDTO is still an interface (no validators yet) — left as
   * @IsObject() pending its own class conversion. Path errors in mappings
   * are the security-critical surface; schema shape is operator-tooling.
   */
  @IsObject()
  source!: SchemaConfigDTO;

  @IsObject()
  target!: SchemaConfigDTO;

  /** Manual-mode mappings. Empty in Phase 1 if user has authored nothing. */
  @IsArray()
  @ArrayMaxSize(MAX_MAPPINGS, { message: `a data mapper can have at most ${MAX_MAPPINGS} mappings` })
  @ValidateNested({ each: true })
  @Type(() => FieldMappingDTO)
  mappings!: FieldMappingDTO[];

  /**
   * Phase 2: populated by DynamicFieldDTO entries. Empty in Phase 1 configs
   * is still valid (no min-length constraint).
   */
  @IsArray()
  @ArrayMaxSize(MAX_DYNAMIC_FIELDS, { message: `a data mapper can have at most ${MAX_DYNAMIC_FIELDS} dynamic fields` })
  @ValidateNested({ each: true })
  @Type(() => DynamicFieldDTO)
  dynamicFields!: DynamicFieldDTO[];

  /** AI-mode configuration. Required when mode === 'ai'. */
  @ValidateIf((o: DataMapperConfigDTO) => o.mode === 'ai')
  @IsNotEmpty()
  @ValidateNested()
  @Type(() => AiConfigDTO)
  @ApiPropertyOptional({ type: () => AiConfigDTO })
  ai?: AiConfigDTO;

  /** Whether the mapper's `result` output wraps the produced object in an array. */
  @IsIn(['single', 'wrapInArray'])
  outputMode!: 'single' | 'wrapInArray';

  /** Mapping-level error mode. Per-line errors aggregate up. */
  @IsIn(['fail', 'emitEmpty', 'fallback'])
  errorMode!: 'fail' | 'emitEmpty' | 'fallback';

  /** Used when errorMode === 'fallback'. Max 64 KiB serialized JSON. */
  @IsOptional()
  @MaxJsonSize(64 * 1024)
  fallbackPayload?: unknown;

  /** @deprecated Never had an effect. Accepted because saved flows hold it. (runner-008-13) */
  @IsOptional()
  @IsIn(['always', 'byHash'])
  cacheMode?: 'always' | 'byHash';
}
