import { ValidationArguments, ValidatorConstraintInterface } from 'class-validator';
/**
 * shared-dto-03-F1: The previous dual-@ValidateIf pattern was broken — class-validator
 * AND-combines every @ValidateIf on a property, so `bindings !== 'wholePayload'` AND
 * `bindings === 'wholePayload'` can never both be true, making the AND always false and
 * skipping ALL validators. Replaced with a single custom constraint that validates both
 * branches correctly.
 */
export declare class IsBindingsConstraint implements ValidatorConstraintInterface {
    validate(value: unknown, _args: ValidationArguments): boolean;
    defaultMessage(_args: ValidationArguments): string;
}
export declare class AiConfigDTO {
    prompt: string;
    /**
     * Either the literal string `'wholePayload'` (send the entire source object) or
     * an array of field-path strings to extract before sending.
     */
    bindings: 'wholePayload' | string[];
    /** @deprecated Has no effect: the model is that of the connected step. Accepted because saved flows hold it. (shared-dto-003-06) */
    model?: string;
    temperature?: number;
}
