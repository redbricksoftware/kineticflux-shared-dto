var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { registerDecorator, ValidatorConstraint, } from 'class-validator';
/**
 * Returns the first key whose value is not a finite number inside [min, max],
 * or `null` when every value passes. Also used by `defaultMessage` so the
 * error names the offending key instead of the whole map.
 */
function firstOffendingKey(value, opts) {
    if (value === null || typeof value !== 'object' || Array.isArray(value))
        return null;
    for (const [key, v] of Object.entries(value)) {
        if (typeof v !== 'number' || !Number.isFinite(v) || v < opts.min || v > opts.max)
            return key;
    }
    return null;
}
let IsFiniteNumberRecordConstraint = class IsFiniteNumberRecordConstraint {
    validate(value, args) {
        if (value === undefined || value === null)
            return true; // @IsOptional / @IsObject own these
        if (typeof value !== 'object' || Array.isArray(value))
            return false;
        const opts = args?.constraints?.[0];
        if (!opts)
            return false;
        return firstOffendingKey(value, opts) === null;
    }
    defaultMessage(args) {
        const property = args?.property ?? 'value';
        const opts = args?.constraints?.[0];
        if (!opts)
            return `${property} could not be validated`;
        if (args?.value === null || typeof args?.value !== 'object' || Array.isArray(args?.value)) {
            return `${property} must be an object mapping ids to numbers`;
        }
        const key = firstOffendingKey(args.value, opts);
        if (key === null)
            return `${property} must map every id to a finite number between ${opts.min} and ${opts.max}`;
        // JSON has no NaN/Infinity literals, but `1e999` parses to Infinity and any
        // JSON value at all can appear here — so the message states what was seen.
        const seen = JSON.stringify(args.value[key]) ?? String(args.value[key]);
        return `${property}["${key}"] must be a finite number between ${opts.min} and ${opts.max} (got ${seen})`;
    }
};
IsFiniteNumberRecordConstraint = __decorate([
    ValidatorConstraint({ name: 'isFiniteNumberRecord', async: false })
], IsFiniteNumberRecordConstraint);
/**
 * Validates a `Record<string, number>` payload value-by-value: every value must
 * be a real, finite JS number within [min, max].
 *
 * `@IsObject()` alone accepts `{ "v": "abc" }`, `{ "v": 1e999 }` (JSON.parse
 * yields Infinity) and `{ "v": -1 }`, all of which reach arithmetic downstream
 * and turn into NaN/Infinity in computed output.
 */
export function IsFiniteNumberRecord(options, validationOptions) {
    return function (object, propertyName) {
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
