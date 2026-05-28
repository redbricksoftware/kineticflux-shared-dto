import {
  registerDecorator,
  type ValidationArguments,
  type ValidationOptions,
  type ValidatorConstraintInterface,
  ValidatorConstraint,
} from 'class-validator';

/**
 * Validates that a value is EITHER a single string OR an array whose every
 * element is a string. `@IsString({ each: true })` only validates the array
 * branch and silently rejects a bare string; this constraint covers both
 * shapes (used by `CredentialFieldRequiredWhenDTO.equals`).
 */
@ValidatorConstraint({ name: 'isStringOrStringArray', async: false })
class IsStringOrStringArrayConstraint implements ValidatorConstraintInterface {
  validate(value: unknown): boolean {
    if (typeof value === 'string') return true;
    if (Array.isArray(value)) return value.every((v) => typeof v === 'string');
    return false;
  }

  defaultMessage(args?: ValidationArguments): string {
    const property = args?.property ?? 'value';
    return `${property} must be a string or an array of strings`;
  }
}

export function IsStringOrStringArray(validationOptions?: ValidationOptions) {
  return function (object: object, propertyName: string) {
    registerDecorator({
      name: 'isStringOrStringArray',
      target: object.constructor,
      propertyName,
      constraints: [],
      options: validationOptions,
      validator: IsStringOrStringArrayConstraint,
    });
  };
}
