/**
 * Credentials for an S3-style ConnectorInstance. Same shape used by the
 * existing artifact-store path (runner/src/worker/artifactStore/s3.ts);
 * promoted here so svc can validate at instance create/update time.
 *
 * Single ConnectorInstance row serves both internal artifact storage
 * (referenced by File Exporter's destination) AND user-facing S3
 * components (Spec C). The role is determined by which component
 * references the instance, not by the row itself.
 *
 * Spec: docs/superpowers/specs/2026-05-11-s3-connector-design.md §3.3
 */
export declare class S3CredentialsDTO {
    accessKeyId: string;
    secretAccessKey: string;
    region: string;
    bucket: string;
    endpoint?: string;
    forcePathStyle?: boolean;
}
