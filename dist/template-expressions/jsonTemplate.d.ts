import type { Segment } from './grammar.js';
/**
 * Is a DATA input with variables meant as JSON, or as text? The engine and the publish
 * check use this one function, so that a flow that may be published also runs.
 *
 * It is JSON when the author's own text begins with `{` or `[`, a JSON token (or a
 * variable) follows, and only white space comes after the closing bracket. A bracket
 * that is never closed is a mistake in JSON. When that does not fit and there are
 * several lines, it is NDJSON if every line that is not empty is JSON by itself.
 * Everything else is text: `[INFO] {{x}}`, `[{{title}}]({{url}})`, `[section]`.
 */
export interface JsonTemplate {
    readonly kind: 'json' | 'ndjson' | 'text';
    /** What is wrong with the JSON whatever its variables hold. Never set for text. */
    readonly error?: string;
    /** Per segment: is it a variable between quotes? Any other one in JSON must hold one JSON value. */
    readonly isQuoted: readonly boolean[];
}
export declare function readJsonTemplate(segments: readonly Segment[]): JsonTemplate;
