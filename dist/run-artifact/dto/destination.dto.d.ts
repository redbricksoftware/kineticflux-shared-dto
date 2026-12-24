import { ValidationOptions } from 'class-validator';
import { DestinationKindENUM } from '../../shared/enums/destination-kind.enum.js';
/** How long the file of an artifact can be kept: a second to 30 days. For the runner and the save check too. (shared-dto-011-02) */
export declare const MIN_ARTIFACT_EXPIRY_SECONDS = 1;
export declare const MAX_ARTIFACT_EXPIRY_SECONDS = 2592000;
export declare class S3DestinationDTO {
    kind: 'S3';
    connectorInstanceId: string;
    bucketKey: string;
    expirySeconds?: number;
}
export declare class SftpDestinationDTO {
    kind: 'SFTP';
    connectorInstanceId: string;
    remotePath: string;
}
export declare class LocalFsDestinationDTO {
    kind: 'LOCAL_FS';
    path: string;
}
export type Destination = {
    kind: 'S3';
    connectorInstanceId: string;
    bucketKey: string;
    expirySeconds?: number;
} | {
    kind: 'SFTP';
    connectorInstanceId: string;
    remotePath: string;
} | {
    kind: 'LOCAL_FS';
    path: string;
};
/**
 * Swagger schema shell for the `Destination` union.
 *
 * NOT the runtime gate. `@IsDestination()` on `CreateRunArtifactDTO.destination` (see
 * that file) is the canonical, sole and sufficient structural + phase-gate validator for
 * the runner→svc write boundary; a discriminated `@ValidateNested` approach would
 * duplicate that logic and could diverge. `DestinationDTO` exists so `oneOf` Swagger refs
 * have a class to point at, and so any *future* consumer that does reach for
 * `@ValidateNested(DestinationDTO)` still gets the Phase 1 gate for free (via
 * `@IsPhase1AllowedDestinationKind()` below, sharing `PHASE_1_UNSUPPORTED_KINDS` with
 * `validateDestinationValue()`) rather than silently accepting SFTP/LOCAL_FS.
 *
 * class-transformer's `@Type` discriminator config maps the `kind` literal to
 * the correct sub-DTO so `@ValidateNested` resolves properly.
 */
export declare class DestinationDTO {
    destination: S3DestinationDTO | SftpDestinationDTO | LocalFsDestinationDTO;
}
/**
 * Per-kind structural invariants, independent of the Phase 1 gate.
 *
 * Mirrors the sub-DTOs' own class-validator decorators exactly:
 * - `S3DestinationDTO`: `bucketKey` non-empty string; `expirySeconds`, if present,
 *   an integer in `[1, 2592000]`.
 * - `SftpDestinationDTO`: `remotePath` non-empty string.
 * - `LocalFsDestinationDTO`: `path` non-empty string; `connectorInstanceId` absent.
 *
 * Exported (in addition to being used internally by `validateDestinationValue`) so kinds
 * that are currently Phase-1-gated — e.g. SFTP — and therefore unreachable through the
 * public `@IsDestination()` / `DestinationDTO` surfaces can still be unit-tested directly.
 */
export declare function validateDestinationShape(dest: Record<string, unknown>, kind: DestinationKindENUM): string | true;
/**
 * Decorator factory.
 *
 * Usage:
 * ```ts
 * class CreateArtifactDTO {
 *   @IsDestination()
 *   destination: Destination;
 * }
 * ```
 */
export declare function IsDestination(validationOptions?: ValidationOptions): (object: object, propertyName: string) => void;
