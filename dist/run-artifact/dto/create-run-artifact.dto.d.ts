import { DestinationKindENUM } from '../../shared/enums/destination-kind.enum.js';
import type { Destination } from './destination.dto.js';
/**
 * Internal-endpoint write body shape for runner → svc artifact metadata creation.
 *
 * POSTed to `POST /internal/runs/:flowRunId/artifacts` after the runner writes
 * bytes to the destination. svc creates the `RunArtifact` row(s) and returns
 * the real `runArtifactId`(s) so the runner can substitute the placeholder UUIDs
 * in vertex outputs.
 *
 * See: `meta/docs/superpowers/specs/2026-05-08-artifact-storage-design.md` §6.4
 */
export declare class CreateRunArtifactDTO {
    flowRunId: string;
    vertexId: string;
    destinationKind: DestinationKindENUM;
    destinationRef: Record<string, unknown>;
    destination: Destination;
    filename: string;
    mimeType: string;
    sizeBytes: number;
    checksum: string;
    metadata?: Record<string, unknown>;
    expiresAt?: string;
}
