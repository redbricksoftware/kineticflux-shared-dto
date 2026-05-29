import { BuiltinOpENUM } from './builtin-op.enum.js';
export type TransformStepDTO = TransformStepBuiltinDTO | TransformStepJsDTO;
export declare class TransformStepBuiltinDTO {
    kind: 'builtin';
    op: BuiltinOpENUM;
    /**
     * Op-specific args. Validated by the runtime against the op's expected
     * args shape; invalid args fail at save time AND at run time.
     *
     * Examples:
     *  - IF_BLANK: { replacement: string }
     *  - DEFAULT: { value: unknown }
     *  - PARSE_DATE: { format?: string }
     *  - FORMAT_DATE: { format: string }
     *  - REGEX_REPLACE: { pattern: string; flags?: string; replacement: string }
     *  - TRIM, LOWERCASE, UPPERCASE, PARSE_NUMBER: no args
     */
    args?: Record<string, unknown>;
}
export declare class TransformStepJsDTO {
    kind: 'js';
    /** Single-expression JavaScript body. Must `return` a value. Bindings: `value`, `$source`. */
    source: string;
}
