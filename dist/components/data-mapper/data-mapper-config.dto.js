// shared-dto/src/components/data-mapper/data-mapper-config.dto.ts
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { ArrayMaxSize, IsArray, IsIn, IsNotEmpty, IsObject, IsOptional, ValidateIf, ValidateNested } from 'class-validator';
import { MaxJsonSize } from '../../shared/validators/maxJsonSize.validator.js';
import { AiConfigDTO } from './ai-config.dto.js';
import { DynamicFieldDTO } from './dynamic-field.dto.js';
import { FieldMappingDTO, MAX_MAPPINGS } from './field-mapping.dto.js';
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
    mode;
    /**
     * SchemaConfigDTO is still an interface (no validators yet) — left as
     * @IsObject() pending its own class conversion. Path errors in mappings
     * are the security-critical surface; schema shape is operator-tooling.
     */
    source;
    target;
    /** Manual-mode mappings. Empty in Phase 1 if user has authored nothing. */
    mappings;
    /**
     * Phase 2: populated by DynamicFieldDTO entries. Empty in Phase 1 configs
     * is still valid (no min-length constraint).
     */
    dynamicFields;
    /** AI-mode configuration. Required when mode === 'ai'. */
    ai;
    /** Whether the mapper's `result` output wraps the produced object in an array. */
    outputMode;
    /** Mapping-level error mode. Per-line errors aggregate up. */
    errorMode;
    /** Used when errorMode === 'fallback'. Max 64 KiB serialized JSON. */
    fallbackPayload;
    /** @deprecated Never had an effect. Accepted because saved flows hold it. (runner-008-13) */
    cacheMode;
}
__decorate([
    IsIn(['manual', 'ai']),
    __metadata("design:type", String)
], DataMapperConfigDTO.prototype, "mode", void 0);
__decorate([
    IsObject(),
    __metadata("design:type", Object)
], DataMapperConfigDTO.prototype, "source", void 0);
__decorate([
    IsObject(),
    __metadata("design:type", Object)
], DataMapperConfigDTO.prototype, "target", void 0);
__decorate([
    IsArray(),
    ArrayMaxSize(MAX_MAPPINGS, { message: `a data mapper can have at most ${MAX_MAPPINGS} mappings` }),
    ValidateNested({ each: true }),
    Type(() => FieldMappingDTO),
    __metadata("design:type", Array)
], DataMapperConfigDTO.prototype, "mappings", void 0);
__decorate([
    IsArray(),
    ArrayMaxSize(MAX_DYNAMIC_FIELDS, { message: `a data mapper can have at most ${MAX_DYNAMIC_FIELDS} dynamic fields` }),
    ValidateNested({ each: true }),
    Type(() => DynamicFieldDTO),
    __metadata("design:type", Array)
], DataMapperConfigDTO.prototype, "dynamicFields", void 0);
__decorate([
    ValidateIf((o) => o.mode === 'ai'),
    IsNotEmpty(),
    ValidateNested(),
    Type(() => AiConfigDTO),
    ApiPropertyOptional({ type: () => AiConfigDTO }),
    __metadata("design:type", AiConfigDTO)
], DataMapperConfigDTO.prototype, "ai", void 0);
__decorate([
    IsIn(['single', 'wrapInArray']),
    __metadata("design:type", String)
], DataMapperConfigDTO.prototype, "outputMode", void 0);
__decorate([
    IsIn(['fail', 'emitEmpty', 'fallback']),
    __metadata("design:type", String)
], DataMapperConfigDTO.prototype, "errorMode", void 0);
__decorate([
    IsOptional(),
    MaxJsonSize(64 * 1024),
    __metadata("design:type", Object)
], DataMapperConfigDTO.prototype, "fallbackPayload", void 0);
__decorate([
    IsOptional(),
    IsIn(['always', 'byHash']),
    __metadata("design:type", String)
], DataMapperConfigDTO.prototype, "cacheMode", void 0);
