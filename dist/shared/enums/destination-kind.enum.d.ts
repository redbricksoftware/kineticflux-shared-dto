/**
 * Discriminator enum for the Destination union.
 *
 * All three values are declared now so Phases 2 and 3 need no shared-dto
 * changes. The `IsDestination` validator in Phase 1 only accepts `S3`;
 * `SFTP` and `LOCAL_FS` will be enabled in Phases 2 and 3 respectively.
 *
 * See: `meta/docs/superpowers/specs/2026-05-08-artifact-storage-design.md` §2
 */
export declare enum DestinationKindENUM {
    S3 = "S3",
    SFTP = "SFTP",
    LOCAL_FS = "LOCAL_FS"
}
