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

export const JSON_SHAPE_MAX_DEPTH = 8;
export const JSON_SHAPE_MAX_KEYS_PER_LEVEL = 200;
export const JSON_SHAPE_MAX_EXAMPLES = 3;
export const JSON_SHAPE_MAX_EXAMPLE_STRING_CHARS = 120;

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

/**
 * Shape maps are keyed by field names taken straight from user-pasted JSON.
 * On a plain `{}` a `__proto__` key hits Object.prototype's setter instead of
 * becoming an own property: the field silently disappears AND the map's
 * prototype is replaced by a shape node, so `map.types` / `map.examples` then
 * resolve to phantom fields. A null-prototype map has no inherited setter, so
 * every key lands as a plain own property.
 */
function emptyShapeMap(): Record<string, JsonShapeNode> {
  return Object.create(null) as Record<string, JsonShapeNode>;
}

function jsonTypeOf(value: unknown): string {
  if (value === null) return 'null';
  if (Array.isArray(value)) return 'array';
  const t = typeof value;
  if (t === 'object') return 'object';
  if (t === 'string' || t === 'number' || t === 'boolean') return t;
  // undefined / function / symbol / bigint — not JSON; reported verbatim so
  // callers can see something odd came through rather than silently dropping it.
  return t;
}

/** Scalars are the only values worth showing inline in a picker. */
function exampleFor(value: unknown): { example: unknown; truncated: boolean } | null {
  const type = jsonTypeOf(value);
  if (type === 'object' || type === 'array') return null;
  if (typeof value === 'string' && value.length > JSON_SHAPE_MAX_EXAMPLE_STRING_CHARS) {
    return { example: `${value.slice(0, JSON_SHAPE_MAX_EXAMPLE_STRING_CHARS)}…`, truncated: true };
  }
  return { example: value, truncated: false };
}

function inferAt(value: unknown, depth: number): JsonShapeNode {
  const type = jsonTypeOf(value);
  const node: JsonShapeNode = { types: [type], examples: [] };

  const ex = exampleFor(value);
  if (ex) {
    node.examples.push(ex.example);
    if (ex.truncated) node.truncated = true;
  }

  if (depth >= JSON_SHAPE_MAX_DEPTH) {
    if (type === 'object' || type === 'array') node.truncated = true;
    return node;
  }

  if (type === 'array') {
    const items = (value as unknown[]).map((el) => inferAt(el, depth + 1));
    if (items.length > 0) node.items = mergeJsonShapes(items);
    return node;
  }

  if (type === 'object') {
    const entries = Object.entries(value as Record<string, unknown>);
    const kept = entries.slice(0, JSON_SHAPE_MAX_KEYS_PER_LEVEL);
    if (kept.length < entries.length) node.truncated = true;
    const children = emptyShapeMap();
    for (const [k, v] of kept) children[k] = inferAt(v, depth + 1);
    node.children = children;
    return node;
  }

  return node;
}

/** Infer the shape tree of one sample payload. */
export function inferJsonShape(data: unknown): JsonShapeNode {
  return inferAt(data, 0);
}

/**
 * Superset merge: union the types, union the children (a key missing from any
 * input is marked `optional: true`), merge array item shapes, concatenate and
 * dedupe examples up to the cap, and propagate `truncated`.
 */
export function mergeJsonShapes(shapes: ReadonlyArray<JsonShapeNode>): JsonShapeNode {
  if (shapes.length === 0) return { types: [], examples: [] };
  // Shallow COPY, never the input itself: the caller below stamps `optional`
  // onto whatever this returns, and mutating a caller's shape in place would
  // corrupt a component's shared `sampleOutputs`-derived shape.
  if (shapes.length === 1) return { ...shapes[0]! };

  const types = new Set<string>();
  const examples: unknown[] = [];
  let truncated = false;
  let optional = false;
  const childKeys = new Set<string>();
  const itemShapes: JsonShapeNode[] = [];

  for (const s of shapes) {
    for (const t of s.types) types.add(t);
    for (const e of s.examples) {
      if (examples.length >= JSON_SHAPE_MAX_EXAMPLES) break;
      if (!examples.some((x) => Object.is(x, e))) examples.push(e);
    }
    if (s.truncated) truncated = true;
    if (s.optional) optional = true;
    if (s.children) for (const k of Object.keys(s.children)) childKeys.add(k);
    if (s.items) itemShapes.push(s.items);
  }

  const merged: JsonShapeNode = { types: [...types].sort(), examples };
  if (truncated) merged.truncated = true;
  if (optional) merged.optional = true;

  if (childKeys.size > 0) {
    // Only shapes that describe an object can CONTRIBUTE a key...
    const objectShapes = shapes.filter((s) => s.types.includes('object'));
    const children = emptyShapeMap();
    for (const key of childKeys) {
      const present = objectShapes.filter((s) => s.children?.[key] !== undefined);
      // ...but EVERY merged shape counts toward whether the key is always
      // there. Narrowing the denominator to the object shapes would report
      // `x` as guaranteed in `[1, 'a', {x: 1}]` — one object shape, one
      // occurrence — and the field picker would offer `arr[].x` as a field
      // that always resolves.
      const child = mergeJsonShapes(present.map((s) => s.children![key]!));
      if (present.length < shapes.length) child.optional = true;
      children[key] = child;
    }
    merged.children = children;
  }

  if (itemShapes.length > 0) merged.items = mergeJsonShapes(itemShapes);

  return merged;
}
