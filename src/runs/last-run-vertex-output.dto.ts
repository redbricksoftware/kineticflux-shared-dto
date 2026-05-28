import { ApiProperty } from '@nestjs/swagger';

/**
 * @deprecated Use {@link LatestVertexOutputDTO} (runs/latestVertexOutput.dto)
 * instead. This DTO is a near-duplicate with differently-named fields
 * (outputJson/runId/runEndedAt vs output/flowRunId/capturedAt). The two should
 * be consolidated onto LatestVertexOutputDTO.
 *
 * NOT deleted here: svc imports it (last-run-output.controller.ts +
 * last-run-output.service.ts) and web imports it (api/flows/useLastRunOutput.ts),
 * so removing it would break both consumer builds. Lane S owns migrating the
 * svc `/last-run-output` endpoint (and its web client) to LatestVertexOutputDTO,
 * then deleting this DTO. Tracked in 2026-05-28 prod-review (shared-dto, item G).
 */
export class LastRunVertexOutputDTO {
  @ApiProperty({ description: 'Outputs object from the most-recent successful run, or null.', type: Object, nullable: true })
  outputJson: unknown | null;

  @ApiProperty({ nullable: true, description: 'FlowRun ID, or null when no successful run exists.' })
  runId: string | null;

  @ApiProperty({ nullable: true, description: 'ISO timestamp of run completion, or null.' })
  runEndedAt: string | null;
}
