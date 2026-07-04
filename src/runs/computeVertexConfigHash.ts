import { createHash } from 'node:crypto';

const UI_ONLY_FIELDS = new Set(['position', 'selected', 'width', 'height', 'dragging', 'positionAbsolute']);

interface VertexInput {
  componentId: string;
  /** Accepts string or number; normalised to string before hashing so `1` and `'1'` produce identical hashes. */
  manifestVersion: string | number;
  data: Record<string, unknown>;
}

interface IncomingEdge {
  fromVertexId: string;
  fromOutputName: string;
  toInputName: string;
}

/**
 * Stable, locally-scoped hash for a vertex's configuration. Used by the
 * partial-run reuse cache to decide whether a vertex's prior output is
 * still semantically valid.
 *
 * Hash inputs:
 * - componentId
 * - manifestVersion
 * - vertex.data with UI-only fields stripped, deeply key-sorted
 * - incoming edges sorted by (toInputName, fromVertexId, fromOutputName)
 *
 * Local hash only — transitive invalidation (an upstream config change
 * forcing this vertex to re-execute) is computed at lookup time by the
 * caller, not by recursive hashing.
 *
 * Pure. No IO. Identical input → identical output across processes.
 */
/** Deterministic, locale-INDEPENDENT string ordering (UTF-16 code-unit order). */
function compareCodeUnits(a: string, b: string): number {
  return a < b ? -1 : a > b ? 1 : 0;
}

export function computeVertexConfigHash(vertex: VertexInput, incomingEdges: readonly IncomingEdge[]): string {
  const cleanData = stripUiFields(vertex.data);
  // DTO-BUG-017: use code-unit ordering, NOT localeCompare — the latter's
  // ordering depends on the process locale / ICU build, so two services under
  // different LANG could order edges differently and produce divergent digests
  // for identical input, breaking the documented cross-process stability.
  const sortedEdges = [...incomingEdges].sort((a, b) => {
    if (a.toInputName !== b.toInputName) return compareCodeUnits(a.toInputName, b.toInputName);
    if (a.fromVertexId !== b.fromVertexId) return compareCodeUnits(a.fromVertexId, b.fromVertexId);
    return compareCodeUnits(a.fromOutputName, b.fromOutputName);
  });
  const payload = stableStringify({
    componentId: vertex.componentId,
    manifestVersion: String(vertex.manifestVersion),
    data: cleanData,
    incomingEdges: sortedEdges,
  });
  return createHash('sha256').update(payload).digest('hex');
}

function stripUiFields(data: Record<string, unknown>): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const k of Object.keys(data)) {
    if (UI_ONLY_FIELDS.has(k)) continue;
    out[k] = data[k];
  }
  return out;
}

/**
 * Thrown by {@link computeVertexConfigHash} when the vertex config cannot be
 * hashed deterministically: it nests deeper than {@link MAX_HASH_DEPTH}
 * (DTO-SEC-022 — bounds a crafted deeply-nested `vertex.data` that would
 * otherwise overflow the call stack with a bare RangeError) or contains a
 * circular reference (DTO-BUG-018 — jsonb data cannot be circular, but the
 * signature accepts in-memory graphs). Callers can catch this typed error
 * instead of an opaque RangeError.
 */
export class VertexConfigHashError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'VertexConfigHashError';
  }
}

/** Max object/array nesting hashed before throwing VertexConfigHashError (DTO-SEC-022). */
export const MAX_HASH_DEPTH = 512;

function stableStringify(value: unknown, depth = 0, ancestors?: WeakSet<object>): string {
  if (value === undefined) return 'null';
  if (value === null || typeof value !== 'object') return JSON.stringify(value);
  // DTO-BUG-018: a non-plain object that carries a `toJSON` (Date, and any
  // custom serializer) has no OWN enumerable keys, so the plain-object branch
  // below would emit '{}' — collapsing e.g. two configs that differ only by a
  // Date value to the same digest. Serialize such values via JSON semantics
  // (Date -> ISO string) so a real config change stays visible to the hash.
  if (value instanceof Date || typeof (value as { toJSON?: unknown }).toJSON === 'function') {
    return JSON.stringify(value);
  }
  // DTO-SEC-022: bound recursion depth so a pathological blob cannot overflow
  // the stack; DTO-BUG-018: path-scoped cycle guard (add on descend, delete on
  // ascend) so a genuine circular reference throws a typed error while a
  // shared (non-cyclic) reference in an in-memory graph is still allowed.
  if (depth > MAX_HASH_DEPTH) {
    throw new VertexConfigHashError(`vertex config exceeds max hash depth (${MAX_HASH_DEPTH})`);
  }
  const seen = ancestors ?? new WeakSet<object>();
  if (seen.has(value)) {
    throw new VertexConfigHashError('vertex config contains a circular reference');
  }
  seen.add(value);
  let out: string;
  if (Array.isArray(value)) {
    out = `[${value.map((v) => stableStringify(v, depth + 1, seen)).join(',')}]`;
  } else {
    // Coerce undefined values to null so {a: undefined, b: 1} hashes identically to {b: 1}:
    // we skip keys whose value is undefined (matching JSON.stringify behaviour) but since
    // undefined is normalised to null above, we instead filter undefined-valued keys to
    // omit them entirely — the same result as if the key were never set.
    const obj = value as Record<string, unknown>;
    const keys = Object.keys(obj)
      .filter((k) => obj[k] !== undefined)
      .sort();
    out = `{${keys.map((k) => `${JSON.stringify(k)}:${stableStringify(obj[k], depth + 1, seen)}`).join(',')}}`;
  }
  seen.delete(value);
  return out;
}
