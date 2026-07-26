var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsInt, IsNotEmpty, IsObject, IsOptional, IsString, Matches, MaxLength, Min, ValidateIf } from 'class-validator';
import { MaxJsonSize } from '../../shared/validators/maxJsonSize.validator.js';
/**
 * Dot-separated, outer→inner loop iteration indices — e.g. `'2.0.7'` means
 * iteration 7 of the innermost loop, inside iteration 0 of its parent, inside
 * iteration 2 of the outermost. A single `'3'` is a non-nested loop's
 * iteration 3.
 *
 * Shared by `CreateVertexPayloadDTO`, `FlowRunVertexResult.loopIterationPath`
 * and the RunEvent loop fields so all three writers validate identically.
 */
export const LOOP_ITERATION_PATH_PATTERN = /^\d+(\.\d+)*$/;
/**
 * Hard cap on a serialized `loopIterationPath`, in characters.
 *
 * 256 chars is roughly 85 nesting levels — unreachable in practice (the
 * executor would exhaust itself long before), so this is a bound on malformed
 * or hostile input rather than a limit real flows can hit.
 *
 * Exported because svc must apply the SAME cap to run-events read off the Redis
 * stream, which never pass through `CreateVertexPayloadDTO`'s decorators. It
 * previously hand-mirrored the literal 256, which is exactly the kind of
 * duplicated constant that drifts.
 */
export const LOOP_ITERATION_PATH_MAX_LENGTH = 256;
export class CreateVertexPayloadDTO {
    vertexId;
    iterationIndex;
    /**
     * Dot-separated outer→inner loop iteration indices (e.g. `'2.0.7'`); null /
     * absent for non-loop vertices.
     *
     * This is the discriminator component of the Run Audit per-vertex upsert key.
     * `iterationIndex` cannot serve that role: it carries only the INNERMOST
     * loop's index, so under nested loops the same (flowRunId, vertexId,
     * iterationIndex) triple recurs on every outer iteration and the writers
     * collapse distinct iterations onto one row. The path is injective for
     * arbitrary nesting depth, so it separates them.
     *
     * `iterationIndex` STAYS — it remains web's display value next to
     * `iterationTotal`. This field is additive, not a replacement.
     */
    loopIterationPath;
    inputPayload;
    outputPayload;
}
__decorate([
    ApiProperty({ description: 'Author-assigned vertex ID from flow DAG', example: 'slack-post-1' }),
    IsString(),
    IsNotEmpty(),
    __metadata("design:type", String)
], CreateVertexPayloadDTO.prototype, "vertexId", void 0);
__decorate([
    ApiProperty({
        description: 'Loop iteration index; null for non-loop vertices.',
        example: 0,
        nullable: true,
        type: Number,
    }),
    ValidateIf((o) => o.iterationIndex !== null),
    IsInt(),
    Min(0),
    __metadata("design:type", Object)
], CreateVertexPayloadDTO.prototype, "iterationIndex", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Dot-separated outer→inner loop iteration indices, e.g. "2.0.7"; null for non-loop vertices. ' +
            'Upsert-key discriminator that distinguishes nested-loop iterations sharing an iterationIndex.',
        example: '2.0.7',
        type: String,
        nullable: true,
    }),
    IsOptional(),
    IsString(),
    MaxLength(LOOP_ITERATION_PATH_MAX_LENGTH),
    Matches(LOOP_ITERATION_PATH_PATTERN, {
        message: 'loopIterationPath must be dot-separated non-negative integers, e.g. "2.0.7"',
    }),
    __metadata("design:type", Object)
], CreateVertexPayloadDTO.prototype, "loopIterationPath", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Resolved inputs passed to component.build(), post-Layer-3 redaction', type: Object }),
    IsOptional(),
    IsObject(),
    MaxJsonSize(512 * 1024),
    __metadata("design:type", Object)
], CreateVertexPayloadDTO.prototype, "inputPayload", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Outputs returned by component.build(), post-stripHandleOutputs', type: Object }),
    IsOptional(),
    IsObject(),
    MaxJsonSize(512 * 1024),
    __metadata("design:type", Object)
], CreateVertexPayloadDTO.prototype, "outputPayload", void 0);
