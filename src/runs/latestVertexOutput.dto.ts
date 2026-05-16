import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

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
  @ApiPropertyOptional({
    type: String,
    nullable: true,
    format: 'uuid',
    description: 'flowRunId of the run that produced this output. Null when no run yet.',
  })
  flowRunId: string | null;

  @ApiPropertyOptional({
    type: Object,
    nullable: true,
    description:
      "The vertex's serializable output object, keyed by output handle name. " +
      "For Agent this is e.g. { response: '…' }. Null when no run yet.",
  })
  output: Record<string, unknown> | null;

  @ApiPropertyOptional({
    type: String,
    nullable: true,
    format: 'date-time',
    description: 'finishedAt of the run that produced this output. Null when no run yet.',
  })
  capturedAt: string | null;
}
