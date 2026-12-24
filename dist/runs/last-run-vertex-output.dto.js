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
import { OutputNotKeptDTO } from './latestVertexOutput.dto.js';
/**
 * @deprecated since 0.x — slated for removal once svc and web migrate off it.
 *
 * Use {@link LatestVertexOutputDTO} (runs/latestVertexOutput.dto) instead.
 * Migration: map `outputJson → output`, `runId → flowRunId`,
 * `runEndedAt → capturedAt`. The svc `/last-run-output` endpoint and its web
 * client (`api/flows/useLastRunOutput.ts`) must both be updated before this
 * DTO can be deleted. Tracked in 2026-05-28 prod-review (shared-dto, item G).
 *
 * NOT deleted here: svc imports it (last-run-output.controller.ts +
 * last-run-output.service.ts) and web imports it (api/flows/useLastRunOutput.ts),
 * so removing it would break both consumer builds. Lane S owns migrating the
 * svc `/last-run-output` endpoint (and its web client) to LatestVertexOutputDTO,
 * then deleting this DTO.
 */
export class LastRunVertexOutputDTO {
    outputJson;
    runId;
    runEndedAt;
    notKept;
}
__decorate([
    ApiProperty({ description: 'Outputs object from the most-recent successful run, or null.', type: Object, nullable: true }),
    __metadata("design:type", Object)
], LastRunVertexOutputDTO.prototype, "outputJson", void 0);
__decorate([
    ApiProperty({ nullable: true, description: 'FlowRun ID, or null when no successful run exists.' }),
    __metadata("design:type", Object)
], LastRunVertexOutputDTO.prototype, "runId", void 0);
__decorate([
    ApiProperty({ nullable: true, description: 'ISO timestamp of run completion, or null.' }),
    __metadata("design:type", Object)
], LastRunVertexOutputDTO.prototype, "runEndedAt", void 0);
__decorate([
    ApiPropertyOptional({
        type: () => OutputNotKeptDTO,
        nullable: true,
        description: 'Parts of the output that were too large to keep. They are missing in the output, though the step gave them. Absent or null: it is complete.',
    }),
    __metadata("design:type", Object)
], LastRunVertexOutputDTO.prototype, "notKept", void 0);
