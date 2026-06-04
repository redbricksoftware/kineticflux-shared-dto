import { ApiProperty } from '@nestjs/swagger';
import { RunArtifactResponseDTO } from './run-artifact.response.dto.js';

/**
 * Response DTO for `GET /organizations/:orgId/runs/:flowRunId/artifacts`.
 *
 * See: `meta/docs/superpowers/specs/2026-05-08-artifact-storage-design.md` §6.1
 */
export class ListRunArtifactsResponseDTO {
  @ApiProperty({
    description: 'All artifacts produced by the run, ordered by createdAt ascending.',
    type: [RunArtifactResponseDTO],
  })
  artifacts!: RunArtifactResponseDTO[];
}
