import { RunArtifactResponseDTO } from './run-artifact.response.dto.js';
/**
 * Response DTO for `GET /organizations/:orgId/runs/:flowRunId/artifacts`.
 *
 * See: `meta/docs/superpowers/specs/2026-05-08-artifact-storage-design.md` §6.1
 */
export declare class ListRunArtifactsResponseDTO {
    artifacts: RunArtifactResponseDTO[];
}
