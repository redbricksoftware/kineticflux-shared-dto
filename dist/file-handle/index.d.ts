/**
 * Inline file handle that flows between CreateFile, SFTP/S3 upload, and
 * SFTP/S3 download components.
 *
 * The handle is an in-process value passed between vertices — it is never
 * serialized to JSON and never crosses a REST boundary. Hence no
 * @ApiProperty decorators, no class-validator metadata.
 *
 * v1 carries bytes inline as a Buffer with a hard 50 MB size cap
 * (FILE_HANDLE_MAX_BYTES). Larger payloads need a separate "artifact-ref"
 * variant — deferred per Spec A §8.1.
 *
 * Spec: meta/docs/superpowers/specs/2026-05-11-file-foundation-design.md §3.1
 */
export interface FileHandle {
    /** Discriminator for the engine's typed-handle system. Always 'file'. */
    handleType: 'file';
    /** Raw bytes. Producer-side sized to FILE_HANDLE_MAX_BYTES. */
    bytes: Buffer;
    /** Display filename (e.g. 'export.csv'). Producer must path-traversal sanitize. */
    filename: string;
    /** MIME type, set by the producer. */
    mimeType: string;
    /** Cached byte length so consumers don't recompute via Buffer.byteLength. */
    sizeBytes: number;
}
/** 50 MB hard cap on inline file handle bytes. Enforced by producers. */
export declare const FILE_HANDLE_MAX_BYTES: number;
