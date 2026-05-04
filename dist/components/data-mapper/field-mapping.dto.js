"use strict";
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
Object.defineProperty(exports, "__esModule", { value: true });
exports.FieldMappingDTO = void 0;
const class_validator_1 = require("class-validator");
/**
 * One drag-line mapping: source path → target path with an optional ordered
 * chain of transforms. Phase 1 only uses scope === '$' (root). Phase 2's
 * nested-array drill-in introduces scope values like '$.lineItems[]'.
 *
 * targetPath / sourcePath / scope grammar (Phase 1):
 *   $                       (root only)
 *   $.<key>(.<key>|[<n>])*  (dotted keys + bracketed indices)
 *
 * Forbidden key segments: __proto__, constructor, prototype — these can
 * pollute Object.prototype in the runner's shared worker process. The runner
 * also rejects them at parse time (defense in depth).
 *
 * Note: TransformStepDTO is a discriminated union of interfaces, so transforms
 * is validated as a plain array here. Per-step shape is validated by the
 * runner against the op's expected args at save and run time.
 *
 * Spec §7
 */
// Reject paths whose dotted key segments are __proto__ / constructor / prototype.
// Bracketed indices ([0], [42]) are always safe.
const PATH_REGEX = /^\$(\.(?!__proto__\b|constructor\b|prototype\b)[A-Za-z_$][A-Za-z0-9_$]*|\[\d+\])*$/;
const PATH_REGEX_MESSAGE = "must be a valid JSONPath like '$' or '$.foo.bar[0]'; segments '__proto__', 'constructor', 'prototype' are forbidden";
class FieldMappingDTO {
    /** Stable client-generated id used by the canvas to anchor the line. */
    id;
    /** JSONPath relative to which sourcePath/targetPath are resolved. Phase 1: '$'. */
    scope;
    sourcePath;
    targetPath;
    /** Run in declared order. [] = direct copy. */
    transforms;
}
exports.FieldMappingDTO = FieldMappingDTO;
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], FieldMappingDTO.prototype, "id", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Matches)(PATH_REGEX, { message: `scope ${PATH_REGEX_MESSAGE}` }),
    __metadata("design:type", String)
], FieldMappingDTO.prototype, "scope", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Matches)(PATH_REGEX, { message: `sourcePath ${PATH_REGEX_MESSAGE}` }),
    __metadata("design:type", String)
], FieldMappingDTO.prototype, "sourcePath", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Matches)(PATH_REGEX, { message: `targetPath ${PATH_REGEX_MESSAGE}` }),
    __metadata("design:type", String)
], FieldMappingDTO.prototype, "targetPath", void 0);
__decorate([
    (0, class_validator_1.IsArray)(),
    __metadata("design:type", Array)
], FieldMappingDTO.prototype, "transforms", void 0);
