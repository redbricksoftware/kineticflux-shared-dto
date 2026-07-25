/**
 * JSON shape inference + superset merge for sample payloads.
 *
 * Pure and dependency-free: consumed by the browser (field picker, samples
 * tab) and by svc (Assist `get_sample_payload`). NEVER throws — hostile or
 * pathological JSON degrades to a truncated shape with `truncated: true`.
 *
 * INPUT CONTRACT: `data` is JSON-derived — acyclic, and not shared with a
 * live object graph. Both hold for every real caller (parsed vertex samples,
 * manifest literals, run payloads). A cyclic graph would recurse until
 * JSON_SHAPE_MAX_DEPTH and then stop, so it terminates, but the depth cap is
 * a backstop and not a cycle detector.
 *
 * OUTPUT CONTRACT: shape trees are SHARED, not cloned — see `JsonShapeNode`.
 * Treat every returned tree as read-only.
 *
 * Spec: docs/superpowers/specs/2026-07-25-component-settings-icon-and-sample-data-design.md §3.5
 */
export declare const JSON_SHAPE_MAX_DEPTH = 8;
export declare const JSON_SHAPE_MAX_KEYS_PER_LEVEL = 200;
export declare const JSON_SHAPE_MAX_EXAMPLES = 3;
export declare const JSON_SHAPE_MAX_EXAMPLE_STRING_CHARS = 120;
/**
 * One node of the inferred shape tree.
 *
 * READ-ONLY. Nodes are shared, not cloned: `mergeJsonShapes` copies only the
 * top level of each node it returns, so a merged tree's nested `children` and
 * `items` are the SAME objects as those of the inputs it was built from.
 * Mutating anything below the root therefore writes through into every other
 * tree built from the same sample — including a component manifest's
 * process-wide static in svc. Consumers that need to annotate a tree (e.g. the
 * field picker marking expanded rows) must keep that state in a side map keyed
 * by path, or clone first.
 */
export interface JsonShapeNode {
    /** Observed JSON types at this position: 'string'|'number'|'boolean'|'null'|'object'|'array'|'undefined'. */
    types: string[];
    /** Present when 'object' is among `types`. */
    children?: Record<string, JsonShapeNode>;
    /** Present when 'array' is among `types` — the merged element shape. */
    items?: JsonShapeNode;
    /** Up to JSON_SHAPE_MAX_EXAMPLES scalar examples; strings truncated. */
    examples: unknown[];
    /** True when the field was missing from at least one merged sibling shape. */
    optional?: boolean;
    /** True when inference or example capture stopped early here. */
    truncated?: boolean;
}
/** Infer the shape tree of one sample payload. */
export declare function inferJsonShape(data: unknown): JsonShapeNode;
/**
 * Superset merge: union the types, union the children (a key missing from any
 * input is marked `optional: true`), merge array item shapes, concatenate and
 * dedupe examples up to the cap, and propagate `truncated`.
 */
export declare function mergeJsonShapes(shapes: ReadonlyArray<JsonShapeNode>): JsonShapeNode;
