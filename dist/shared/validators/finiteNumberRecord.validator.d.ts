import { type ValidationOptions } from 'class-validator';
export interface FiniteNumberRecordOptions {
    /** Inclusive lower bound for every value in the record. */
    min: number;
    /** Inclusive upper bound for every value in the record. */
    max: number;
}
/**
 * Validates a `Record<string, number>` payload value-by-value: every value must
 * be a real, finite JS number within [min, max].
 *
 * `@IsObject()` alone accepts `{ "v": "abc" }`, `{ "v": 1e999 }` (JSON.parse
 * yields Infinity) and `{ "v": -1 }`, all of which reach arithmetic downstream
 * and turn into NaN/Infinity in computed output.
 */
export declare function IsFiniteNumberRecord(options: FiniteNumberRecordOptions, validationOptions?: ValidationOptions): (object: object, propertyName: string) => void;
