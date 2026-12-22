import { type ValidationOptions } from 'class-validator';
/**
 * Closed-shape check for `CreateRunArtifactDTO.destinationRef`, by the sibling
 * `destinationKind`. It blocks literal private hosts only; whoever dials the
 * endpoint must still resolve and check the address.
 *
 * An http endpoint is accepted. Whether plain http may be used is the runner's
 * decision (KINETICFLUX_ALLOW_INSECURE_ARTIFACT_HTTP), made before the upload
 * that this record describes.
 */
export declare function IsDestinationRef(validationOptions?: ValidationOptions): (object: object, propertyName: string) => void;
