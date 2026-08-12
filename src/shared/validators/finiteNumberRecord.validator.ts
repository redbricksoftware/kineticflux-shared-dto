import {
  registerDecorator,
  type ValidationArguments,
  type ValidationOptions,
  type ValidatorConstraintInterface,
  ValidatorConstraint,
} from 'class-validator';

export interface FiniteNumberRecordOptions {
  /** Inclusive lower bound for every value in the record. */
  min: number;
  /** Inclusive upper bound for every value in the record. */
  max: number;
}

/**
 * Returns the first key whose value is not a finite number inside [min, max],
 * or `null` when every value passes. Also used by `defaultMessage` so the
 * error names the offending key instead of the whole map.
 */
function firstOffendingKey(value: unknown, opts: FiniteNumberRecordOptions): string | null {
  if (value === null || typeof value !== 'object' || Array.isArray(value)) return null;
  for (const [key, v] of Object.entries(value as Record<string, unknown>)) {
    if (typeof v !== 'number' || !Number.isFinite(v) || v < opts.min || v > opts.max) return key;
  }
  return null;
}

@ValidatorConstraint({ name: 'isFiniteNumberRecord', async: false })
class IsFiniteNumberRecordConstraint implements ValidatorConstraintInterface {
  validate(value: unknown, args?: ValidationArguments): boolean {
    if (value === undefined || value === null) return true; // @IsOptional / @IsObject own these
    if (typeof value !== 'object' || Array.isArray(value)) return false;
    const opts = args?.constraints?.[0] as FiniteNumberRecordOptions | undefined;
    if (!opts) return false;
    return firstOffendingKey(value, opts) === null;
  }

  defaultMessage(args?: ValidationArguments): string {
    const property = args?.property ?? 'value';
    const opts = args?.constraints?.[0] as FiniteNumberRecordOptions | undefined;
    if (!opts) return `${property} could not be validated`;
    if (args?.value === null || typeof args?.value !== 'object' || Array.isArray(args?.value)) {
      return `${property} must be an object mapping ids to numbers`;
    }
    const key = firstOffendingKey(args.value, opts);
    if (key === null) return `${property} must map every id to a finite number between ${opts.min} and ${opts.max}`;
    // JSON has no NaN/Infinity literals, but `1e999` parses to Infinity and any
    // JSON value at all can appear here — so the message states what was seen.
    const seen = JSON.stringify((args.value as Record<string, unknown>)[key]) ?? String((args.value as Record<string, unknown>)[key]);
    return `${property}["${key}"] must be a finite number between ${opts.min} and ${opts.max} (got ${seen})`;
  }
}

/**
 * Validates a `Record<string, number>` payload value-by-value: every value must
 * be a real, finite JS number within [min, max].
 *
 * `@IsObject()` alone accepts `{ "v": "abc" }`, `{ "v": 1e999 }` (JSON.parse
 * yields Infinity) and `{ "v": -1 }`, all of which reach arithmetic downstream
 * and turn into NaN/Infinity in computed output.
 */
export function IsFiniteNumberRecord(options: FiniteNumberRecordOptions, validationOptions?: ValidationOptions) {
  return function (object: object, propertyName: string) {
    registerDecorator({
      name: 'isFiniteNumberRecord',
      target: object.constructor,
      propertyName,
      constraints: [options],
      options: validationOptions,
      validator: IsFiniteNumberRecordConstraint,
    });
  };
}
