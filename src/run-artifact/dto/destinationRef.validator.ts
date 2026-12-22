import { registerDecorator, type ValidationArguments, type ValidationOptions } from 'class-validator';
import { DestinationKindENUM } from '../../shared/enums/destination-kind.enum.js';
import { isPublicUrlLiteral } from '../../validators/isPublicUrl.validator.js';

/** Returns what is wrong with the value, or null when it is acceptable. */
type FieldCheck = (value: unknown) => string | null;

interface RefField {
  readonly required: boolean;
  readonly check: FieldCheck;
}

const text =
  (maxLength: number): FieldCheck =>
  (v) =>
    typeof v === 'string' && v.length > 0 && v.length <= maxLength ? null : `must be a string of 1-${maxLength} characters`;

const pattern =
  (re: RegExp, message: string): FieldCheck =>
  (v) =>
    typeof v === 'string' && re.test(v) ? null : message;

const port: FieldCheck = (v) => (Number.isInteger(v) && (v as number) >= 1 && (v as number) <= 65535 ? null : 'must be a port number');

const REF_FIELDS: Record<DestinationKindENUM, Record<string, RefField>> = {
  [DestinationKindENUM.S3]: {
    bucketKey: { required: true, check: text(1024) },
    // Both end up in the request URL. The patterns admit legacy bucket names but
    // nothing that could change the host or path segment.
    bucket: { required: true, check: pattern(/^[A-Za-z0-9][A-Za-z0-9._-]{0,254}$/, 'must be a bucket name') },
    region: { required: true, check: pattern(/^[a-z0-9-]{1,64}$/, 'must be lowercase letters, numbers and hyphens') },
    endpoint: { required: false, check: (v) => (isPublicUrlLiteral(v, ['http', 'https']) ? null : 'must be a public http(s) URL without credentials') },
    // Equality with the validated destination.expirySeconds is checked below.
    expirySeconds: { required: false, check: () => null },
  },
  [DestinationKindENUM.SFTP]: {
    remotePath: { required: true, check: text(4096) },
    host: { required: true, check: text(253) },
    port: { required: true, check: port },
  },
  [DestinationKindENUM.LOCAL_FS]: {
    localPath: { required: true, check: text(4096) },
    runnerId: { required: true, check: text(255) },
    hostname: { required: true, check: text(255) },
  },
};

function describeProblem(value: unknown, owner: { destinationKind?: unknown; destination?: unknown }): string | null {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) return 'destinationRef must be an object';

  const kind = owner.destinationKind;
  if (typeof kind !== 'string' || !Object.hasOwn(REF_FIELDS, kind)) return 'destinationRef cannot be checked without a valid destinationKind';
  const fields = REF_FIELDS[kind as DestinationKindENUM];
  const ref = value as Record<string, unknown>;

  for (const key of Object.keys(ref)) {
    if (!Object.hasOwn(fields, key)) return `destinationRef.${key} is not allowed for ${kind} destinations`;
  }
  for (const [key, field] of Object.entries(fields)) {
    if (ref[key] === undefined && !field.required) continue;
    const problem = field.check(ref[key]);
    if (problem) return `destinationRef.${key} ${problem}`;
  }

  // svc reads the expiry from the ref, so a different value here would bypass
  // the maximum enforced on destination.expirySeconds.
  if (ref.expirySeconds !== undefined && ref.expirySeconds !== (owner.destination as { expirySeconds?: unknown } | null | undefined)?.expirySeconds) {
    return 'destinationRef.expirySeconds must equal destination.expirySeconds';
  }
  return null;
}

/**
 * Closed-shape check for `CreateRunArtifactDTO.destinationRef`, by the sibling
 * `destinationKind`. It blocks literal private hosts only; whoever dials the
 * endpoint must still resolve and check the address.
 *
 * An http endpoint is accepted. Whether plain http may be used is the runner's
 * decision (KINETICFLUX_ALLOW_INSECURE_ARTIFACT_HTTP), made before the upload
 * that this record describes.
 */
export function IsDestinationRef(validationOptions?: ValidationOptions) {
  return (object: object, propertyName: string) =>
    registerDecorator({
      name: 'isDestinationRef',
      target: object.constructor,
      propertyName,
      options: validationOptions,
      validator: {
        validate: (value: unknown, args: ValidationArguments): boolean => describeProblem(value, args.object) === null,
        defaultMessage: (args: ValidationArguments): string => describeProblem(args.value, args.object) ?? 'destinationRef is invalid',
      },
    });
}
