import { type ValidationOptions } from 'class-validator';
/**
 * Closed-shape check for `CreateRunArtifactDTO.destinationRef`, by the sibling
 * `destinationKind`. It blocks literal private hosts only; whoever dials the
 * endpoint must still resolve and check the address.
 */
export declare function IsDestinationRef(validationOptions?: ValidationOptions): (object: object, propertyName: string) => void;
