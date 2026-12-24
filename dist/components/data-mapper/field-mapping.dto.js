// shared-dto/src/components/data-mapper/field-mapping.dto.ts
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { plainToInstance, Transform } from 'class-transformer';
import { ArrayMaxSize, IsArray, IsObject, IsString, Matches, MaxLength, ValidateNested } from 'class-validator';
import { DATA_PATH_SEGMENT } from './dataPath.js';
import { TransformStepBuiltinDTO, TransformStepJsDTO } from './transform-step.dto.js';
/**
 * One drag-line mapping: source path → target path with an optional ordered
 * chain of transforms. Phase 1 only uses scope === '$' (root). Phase 2's
 * nested-array drill-in introduces scope values like '$.lineItems[]'.
 *
 * targetPath / sourcePath / scope grammar (Phase 1):
 *   $                       (root only)
 *   $.<key>(.<key>|[<n>])*  (dotted keys + bracketed indices)
 *   ['<any key>']           (a key that is no identifier, see dataPath.ts)
 *
 * Forbidden key segments: __proto__, constructor, prototype — these can
 * pollute Object.prototype in the runner's shared worker process. The runner
 * also rejects them at parse time (defense in depth).
 *
 * Each transform step is validated here by its `kind`. The op-specific contents of
 * `args` are checked only by the runner, at run time.
 *
 * Spec §7
 *
 * RUN-SEC-017 (shared-dto half): bracketed indices are bounded to ≤6 digits
 * (max 999999) so a saved path like '$.x[2000000000]' is rejected at the DTO
 * edge — a 10-digit index would otherwise grow an array to ~16GB and OOM a
 * shared worker (jsonPathWrite in the runner's data-mapper). This is
 * defense-in-depth, not the functional fix: the runner already hard-caps
 * array growth at write time (MAX_ARRAY_INDEX=10_000,
 * src/components/data-mapper/jsonPath.ts). The 6-digit bound is deliberately
 * generous headroom above that runtime cap so no legitimate saved mapping is
 * ever rejected here that the runner would still accept.
 */
export const PATH_REGEX = new RegExp(String.raw `^\$${DATA_PATH_SEGMENT}*$`);
export const PATH_REGEX_MESSAGE = `must be a valid JSONPath like '$', '$.foo.bar[0]' or "$['first-name']"; array indices must be ≤ 6 digits; segments '__proto__', 'constructor', 'prototype' are forbidden`;
/** A path, or one of an array with "[]" at its end: each of its elements. (runner-009-07) */
export const SCOPE_REGEX = new RegExp(String.raw `^\$(?:${DATA_PATH_SEGMENT}+(?:\[\])?)?$`);
export const SCOPE_REGEX_MESSAGE = "must be '$', or the path of an array like '$.items[]'; array indices must be ≤ 6 digits; segments '__proto__', 'constructor', 'prototype' are forbidden";
/** What a template or a prompt can refer to: a path of the record, or `$dynamic.<name>`. (shared-dto-003-02) */
export const FIELD_REF_REGEX = new RegExp(String.raw `^(?:\$${DATA_PATH_SEGMENT}*|\$dynamic\.[^.{}]+)$`);
export const FIELD_REF_REGEX_MESSAGE = `${PATH_REGEX_MESSAGE}; or '$dynamic.<name>' for a dynamic field`;
/** Many more than a person draws. They keep one config from holding up the worker. (runner-009-02) */
export const MAX_MAPPINGS = 1000;
export const MAX_TRANSFORMS_PER_MAPPING = 50;
/**
 * Gives a step the class of its `kind`, so its decorators run. Anything else is
 * returned as is, for the validators to reject. Not `@Type` with a discriminator:
 * class-transformer throws a TypeError there when an element is null.
 */
function toTransformStep(step) {
    const kind = step?.kind;
    if (kind === 'builtin')
        return plainToInstance(TransformStepBuiltinDTO, step);
    if (kind === 'js')
        return plainToInstance(TransformStepJsDTO, step);
    return step;
}
export class FieldMappingDTO {
    /** Stable client-generated id used by the canvas to anchor the line. */
    id;
    /** JSONPath relative to which sourcePath/targetPath are resolved: '$', or '$.items[]' for each element of an array. */
    scope;
    sourcePath;
    // MaxLength(256) mirrors the sibling DynamicFieldDTO.scope bound (also
    // PATH_REGEX-validated) — belt-and-suspenders against a pathological giant
    // path string reaching jsonPathWrite (RUN-SEC-017).
    targetPath;
    /** Run in declared order. [] = direct copy. */
    transforms;
}
__decorate([
    IsString(),
    __metadata("design:type", String)
], FieldMappingDTO.prototype, "id", void 0);
__decorate([
    IsString(),
    Matches(SCOPE_REGEX, { message: `scope ${SCOPE_REGEX_MESSAGE}` }),
    __metadata("design:type", String)
], FieldMappingDTO.prototype, "scope", void 0);
__decorate([
    IsString(),
    Matches(PATH_REGEX, { message: `sourcePath ${PATH_REGEX_MESSAGE}` }),
    __metadata("design:type", String)
], FieldMappingDTO.prototype, "sourcePath", void 0);
__decorate([
    IsString(),
    MaxLength(256),
    Matches(PATH_REGEX, { message: `targetPath ${PATH_REGEX_MESSAGE}` }),
    __metadata("design:type", String)
], FieldMappingDTO.prototype, "targetPath", void 0);
__decorate([
    IsArray(),
    ArrayMaxSize(MAX_TRANSFORMS_PER_MAPPING, { message: `a mapping can have at most ${MAX_TRANSFORMS_PER_MAPPING} transforms` }),
    IsObject({ each: true }) // ValidateNested skips null elements
    ,
    ValidateNested({ each: true }),
    Transform(({ value }) => (Array.isArray(value) ? value.map(toTransformStep) : value), { toClassOnly: true }),
    __metadata("design:type", Array)
], FieldMappingDTO.prototype, "transforms", void 0);
