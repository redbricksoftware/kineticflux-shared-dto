/**
 * One placeholder→real-id substitution. The runner's artifact-store emits a
 * placeholder UUID in vertex outputs before the artifact metadata POST; svc
 * returns the real `runArtifactId` once the row is created. This pair lets svc
 * swap the placeholder for the real id in the persisted `FlowRun.result`.
 */
export declare class ArtifactSubstitutionDTO {
    placeholderId: string;
    runArtifactId: string;
}
/**
 * Internal-endpoint body for `POST /internal/runs/:flowRunId/reconcile-artifacts`.
 *
 * POSTed by the runner's artifact-retry-worker after it drains a fallback-queue
 * batch that the live POST-hook could not deliver before the run terminated. By
 * the time the retry succeeds, `FlowRun.result` has already been persisted WITH
 * the placeholder UUIDs; this body lets svc reconcile those placeholders to the
 * real `runArtifactId`s so API consumers never see dangling placeholders.
 *
 * Mirrors the create-run-artifact internal-write pattern: org is resolved
 * server-side from the FlowRun FK (svc-H2), never trusted from the body.
 *
 * See: 61-F1 (retry-path artifacts leave dangling placeholder UUIDs in
 * FlowRun.result).
 */
export declare class ReconcileArtifactsDTO {
    substitutions: ArtifactSubstitutionDTO[];
}
