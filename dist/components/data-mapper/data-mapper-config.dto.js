"use strict";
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
Object.defineProperty(exports, "__esModule", { value: true });
exports.DataMapperConfigDTO = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const ai_config_dto_1 = require("./ai-config.dto");
const dynamic_field_dto_1 = require("./dynamic-field.dto");
const field_mapping_dto_1 = require("./field-mapping.dto");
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
class DataMapperConfigDTO {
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
    /** Used when errorMode === 'fallback'. */
    fallbackPayload;
    /** When 'byHash', the runtime caches output keyed by hash(input + config). Phase 1 implements. */
    cacheMode;
}
exports.DataMapperConfigDTO = DataMapperConfigDTO;
__decorate([
    (0, class_validator_1.IsIn)(['manual', 'ai']),
    __metadata("design:type", String)
], DataMapperConfigDTO.prototype, "mode", void 0);
__decorate([
    (0, class_validator_1.IsObject)(),
    __metadata("design:type", Object)
], DataMapperConfigDTO.prototype, "source", void 0);
__decorate([
    (0, class_validator_1.IsObject)(),
    __metadata("design:type", Object)
], DataMapperConfigDTO.prototype, "target", void 0);
__decorate([
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => field_mapping_dto_1.FieldMappingDTO),
    __metadata("design:type", Array)
], DataMapperConfigDTO.prototype, "mappings", void 0);
__decorate([
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => dynamic_field_dto_1.DynamicFieldDTO),
    __metadata("design:type", Array)
], DataMapperConfigDTO.prototype, "dynamicFields", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => ai_config_dto_1.AiConfigDTO),
    (0, swagger_1.ApiPropertyOptional)({ type: () => ai_config_dto_1.AiConfigDTO }),
    __metadata("design:type", ai_config_dto_1.AiConfigDTO)
], DataMapperConfigDTO.prototype, "ai", void 0);
__decorate([
    (0, class_validator_1.IsIn)(['single', 'wrapInArray']),
    __metadata("design:type", String)
], DataMapperConfigDTO.prototype, "outputMode", void 0);
__decorate([
    (0, class_validator_1.IsIn)(['fail', 'emitEmpty', 'fallback']),
    __metadata("design:type", String)
], DataMapperConfigDTO.prototype, "errorMode", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Object)
], DataMapperConfigDTO.prototype, "fallbackPayload", void 0);
__decorate([
    (0, class_validator_1.IsIn)(['always', 'byHash']),
    __metadata("design:type", String)
], DataMapperConfigDTO.prototype, "cacheMode", void 0);
