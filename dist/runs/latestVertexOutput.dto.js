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
/** What of an output is not in an answer, because it was too large for the run history. */
export class OutputNotKeptDTO {
    everything;
    fields;
}
__decorate([
    ApiProperty({ type: Boolean, description: 'Nothing of the output was kept, not even the names of its fields.' }),
    __metadata("design:type", Boolean)
], OutputNotKeptDTO.prototype, "everything", void 0);
__decorate([
    ApiProperty({ type: [String], description: 'The fields that the step gave and that are missing here.' }),
    __metadata("design:type", Array)
], OutputNotKeptDTO.prototype, "fields", void 0);
/**
 * Wire DTO for
 * `GET /organizations/:orgId/flows/:flowId/vertices/:vertexId/latest-output`.
 *
 * Returns the per-vertex output map from the most recent FlowRun that
 * produced output for the requested vertex. The Data Mapper modal calls
 * this to seed its Source pane when an upstream edge is wired into its
 * `source` input (see
 * `meta/docs/superpowers/specs/2026-05-16-data-mapper-upstream-source-design.md`).
 *
 * All three fields are null when no run for this (flowId, vertexId) has
 * ever produced output — the caller renders the no-run-yet state.
 */
export class LatestVertexOutputDTO {
    flowRunId;
    output;
    capturedAt;
    notKept;
}
__decorate([
    ApiPropertyOptional({
        type: String,
        nullable: true,
        format: 'uuid',
        description: 'flowRunId of the run that produced this output. Null when no run yet.',
    }),
    __metadata("design:type", Object)
], LatestVertexOutputDTO.prototype, "flowRunId", void 0);
__decorate([
    ApiPropertyOptional({
        type: Object,
        nullable: true,
        description: "The vertex's serializable output object, keyed by output handle name. " +
            "For Agent this is e.g. { response: '…' }. Null when no run yet.",
    }),
    __metadata("design:type", Object)
], LatestVertexOutputDTO.prototype, "output", void 0);
__decorate([
    ApiPropertyOptional({
        type: String,
        nullable: true,
        format: 'date-time',
        description: 'finishedAt of the run that produced this output. Null when no run yet.',
    }),
    __metadata("design:type", Object)
], LatestVertexOutputDTO.prototype, "capturedAt", void 0);
__decorate([
    ApiPropertyOptional({
        type: () => OutputNotKeptDTO,
        nullable: true,
        description: 'Parts of the output that were too large to keep. They are missing in the output, though the step gave them. Absent or null: it is complete.',
    }),
    __metadata("design:type", Object)
], LatestVertexOutputDTO.prototype, "notKept", void 0);
