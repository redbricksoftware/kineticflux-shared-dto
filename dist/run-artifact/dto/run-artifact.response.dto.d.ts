import { DestinationKindENUM } from '../../shared/enums/destination-kind.enum.js';
/**
 * Read-side DTO for a single `RunArtifact` row.
 *
 * The `signedUrl` field is populated for S3 artifacts on every GET — svc
 * re-mints a short-lived signed URL (15 min TTL or time-until-expiresAt).
 * For SFTP and LOCAL_FS destinations there is no retrievable URL, so this
 * field is null and the UI shows a "copy path" affordance instead.
 *
 * See: `meta/docs/superpowers/specs/2026-05-08-artifact-storage-design.md` §6.1, §7
 */
export declare class RunArtifactResponseDTO {
    runArtifactId: string;
    organizationId: string;
    flowRunId: string;
    vertexId: string;
    destinationKind: DestinationKindENUM;
    destinationRef: Record<string, unknown>;
    filename: string;
    mimeType: string;
    sizeBytes: string;
    checksum: string;
    createdAt: Date;
    expiresAt: Date | null;
    metadataJson: Record<string, unknown> | null;
    signedUrl: string | null;
}
