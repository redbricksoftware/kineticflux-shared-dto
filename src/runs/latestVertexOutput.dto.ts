import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

/** What of an output is not in an answer, because it was too large for the run history. */
export class OutputNotKeptDTO {
  @ApiProperty({ type: Boolean, description: 'Nothing of the output was kept, not even the names of its fields.' })
  everything!: boolean;

  @ApiProperty({ type: [String], description: 'The fields that the step gave and that are missing here.' })
  fields!: string[];
}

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
  flowRunId!: string | null;

  @ApiPropertyOptional({
    type: Object,
    nullable: true,
    description:
      "The vertex's serializable output object, keyed by output handle name. " +
      "For Agent this is e.g. { response: '…' }. Null when no run yet.",
  })
  output!: Record<string, unknown> | null;

  @ApiPropertyOptional({
    type: String,
    nullable: true,
    format: 'date-time',
    description: 'finishedAt of the run that produced this output. Null when no run yet.',
  })
  capturedAt!: string | null;

  @ApiPropertyOptional({
    type: () => OutputNotKeptDTO,
    nullable: true,
    description: 'Parts of the output that were too large to keep. They are missing in the output, though the step gave them. Absent or null: it is complete.',
  })
  notKept?: OutputNotKeptDTO | null;
}
