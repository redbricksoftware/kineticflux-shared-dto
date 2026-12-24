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
  @ApiProperty({ description: 'Outputs object from the most-recent successful run, or null.', type: Object, nullable: true })
  outputJson: unknown | null;

  @ApiProperty({ nullable: true, description: 'FlowRun ID, or null when no successful run exists.' })
  runId!: string | null;

  @ApiProperty({ nullable: true, description: 'ISO timestamp of run completion, or null.' })
  runEndedAt!: string | null;

  @ApiPropertyOptional({
    type: () => OutputNotKeptDTO,
    nullable: true,
    description: 'Parts of the output that were too large to keep. They are missing in the output, though the step gave them. Absent or null: it is complete.',
  })
  notKept?: OutputNotKeptDTO | null;
}
