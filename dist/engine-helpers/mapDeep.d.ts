/**
 * Copy `value` with the parts replaced for which `replace` returns something.
 * Unchanged parts are shared, and `value` itself is returned when nothing changed.
 * Goes into arrays and plain objects only.
 */
export declare function mapDeep(value: unknown, replace: (part: object | string) => {
    readonly to: unknown;
} | undefined, seen?: Map<object, unknown>): unknown;
