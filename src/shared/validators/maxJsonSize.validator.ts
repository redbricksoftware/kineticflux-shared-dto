import {
  registerDecorator,
  type ValidationArguments,
  type ValidationOptions,
  type ValidatorConstraintInterface,
  ValidatorConstraint,
} from 'class-validator';

@ValidatorConstraint({ name: 'maxJsonSize', async: false })
class MaxJsonSizeConstraint implements ValidatorConstraintInterface {
  validate(value: unknown, args?: ValidationArguments): boolean {
    const maxBytes = (args?.constraints?.[0] as number | undefined) ?? 0;
    if (value === undefined || value === null) return true;
    try {
      const serialized = JSON.stringify(value);
      if (typeof serialized !== 'string') return false;
      return Buffer.byteLength(serialized, 'utf8') <= maxBytes;
    } catch {
      return false;
    }
  }

  defaultMessage(args?: ValidationArguments): string {
    const property = args?.property ?? 'value';
    const max = (args?.constraints?.[0] as number | undefined) ?? 0;
    return `${property} serialized JSON exceeds ${max} bytes`;
  }
}

export function MaxJsonSize(maxBytes: number, validationOptions?: ValidationOptions) {
  return function (object: object, propertyName: string) {
    registerDecorator({
      name: 'maxJsonSize',
      target: object.constructor,
      propertyName,
      constraints: [maxBytes],
      options: validationOptions,
      validator: MaxJsonSizeConstraint,
    });
  };
}
