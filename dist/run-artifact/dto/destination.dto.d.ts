import { ValidationOptions } from 'class-validator';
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
 * Top-level destination DTO used on every artifact-producing component input.
 *
 * class-transformer's `@Type` discriminator config maps the `kind` literal to
 * the correct sub-DTO so `@ValidateNested` resolves properly.
 */
export declare class DestinationDTO {
    destination: S3DestinationDTO | SftpDestinationDTO | LocalFsDestinationDTO;
}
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
