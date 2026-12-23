import { Relation } from 'typeorm';
import { Organization } from '../auth/organization.entity.js';
import { FlowRun } from '../runs/flowRun.entity.js';
import { StandardFields } from '../shared/models/standardField.entity.js';
import { DestinationKindENUM } from '../shared/enums/destination-kind.enum.js';
/**
 * Durable metadata row created after the runner writes artifact bytes to a
 * destination. One row per file produced by a component vertex in a single run.
 *
 * Bytes are NEVER stored in Postgres. Even small files go to the destination —
 * keeping the row uniform across `destinationKind` is more valuable than the
 * size win.
 *
 * `destinationRef` is denormalized — it captures bucket/host/port at write
 * time so a later credentials change or connector deletion does not break
 * artifact metadata.
 *
 * Indexes:
 *   run_artifact_org_run_idx     (organizationId, flowRunId) — list-for-run
 *   run_artifact_org_created_idx (organizationId, createdAt DESC) — org-wide recency list
 *   run_artifact_expires_idx     (expiresAt) WHERE expiresAt IS NOT NULL — retention sweep
 *
 * See: `meta/docs/superpowers/specs/2026-05-08-artifact-storage-design.md` §4
 */
export declare class RunArtifact {
    runArtifactId: string;
    organizationId: string;
    organization: Relation<Organization>;
    flowRunId: string;
    flowRun: Relation<FlowRun>;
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
    /**
     * How often the retention sweep of svc failed to delete the object, and when it may
     * try again (null: at any time). Internal to the sweep, so never loaded by default.
     */
    sweepAttempts?: number;
    sweepRetryAt?: Date | null;
    standardFields: StandardFields;
}
