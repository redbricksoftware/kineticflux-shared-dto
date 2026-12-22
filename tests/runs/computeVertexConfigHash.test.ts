import { computeVertexConfigHash, MAX_HASH_DEPTH, VertexConfigHashError } from '../../src/runs/computeVertexConfigHash.js';

const baseVertex = {
  componentId: 'http_request',
  manifestVersion: '1.0.0',
  data: { url: 'https://example.com', method: 'GET' },
};
const noEdges: Array<{ fromVertexId: string; fromOutputName: string; toInputName: string }> = [];

describe('computeVertexConfigHash', () => {
  it('returns a 64-char hex SHA-256 digest', () => {
    expect(computeVertexConfigHash(baseVertex, noEdges)).toMatch(/^[0-9a-f]{64}$/);
  });

  it('is deterministic across calls', () => {
    expect(computeVertexConfigHash(baseVertex, noEdges))
      .toBe(computeVertexConfigHash(baseVertex, noEdges));
  });

  it('is insensitive to data key ordering', () => {
    const h1 = computeVertexConfigHash({ ...baseVertex, data: { url: 'u', method: 'GET' } }, noEdges);
    const h2 = computeVertexConfigHash({ ...baseVertex, data: { method: 'GET', url: 'u' } }, noEdges);
    expect(h1).toBe(h2);
  });

  it('changes when componentId changes', () => {
    expect(computeVertexConfigHash(baseVertex, noEdges))
      .not.toBe(computeVertexConfigHash({ ...baseVertex, componentId: 'http_post' }, noEdges));
  });

  it('changes when manifestVersion changes', () => {
    expect(computeVertexConfigHash(baseVertex, noEdges))
      .not.toBe(computeVertexConfigHash({ ...baseVertex, manifestVersion: '1.0.1' }, noEdges));
  });

  it('changes when an input value changes', () => {
    expect(computeVertexConfigHash(baseVertex, noEdges))
      .not.toBe(computeVertexConfigHash({ ...baseVertex, data: { ...baseVertex.data, url: 'https://x' } }, noEdges));
  });

  it('changes when incoming edges change', () => {
    const e1 = [{ fromVertexId: 'A', fromOutputName: 'out', toInputName: 'in' }];
    const e2 = [{ fromVertexId: 'B', fromOutputName: 'out', toInputName: 'in' }];
    expect(computeVertexConfigHash(baseVertex, e1))
      .not.toBe(computeVertexConfigHash(baseVertex, e2));
  });

  it('is insensitive to incoming edge ordering', () => {
    const a = [
      { fromVertexId: 'A', fromOutputName: 'out', toInputName: 'in1' },
      { fromVertexId: 'B', fromOutputName: 'out', toInputName: 'in2' },
    ];
    const b = [
      { fromVertexId: 'B', fromOutputName: 'out', toInputName: 'in2' },
      { fromVertexId: 'A', fromOutputName: 'out', toInputName: 'in1' },
    ];
    expect(computeVertexConfigHash(baseVertex, a))
      .toBe(computeVertexConfigHash(baseVertex, b));
  });

  // shared-dto-012-01: canvas state (position, selected, width, ...) lives on the
  // graph node, never in node.data. A key with such a name in data is a component
  // input, so ignoring it would reuse stale output.
  it.each(['width', 'height', 'position', 'selected'])('changes when a component input named %s changes', (name) => {
    const vertex = (value: number) => ({ componentId: 'image-resize', manifestVersion: 1, data: { [name]: value } });
    expect(computeVertexConfigHash(vertex(800), noEdges)).not.toBe(computeVertexConfigHash(vertex(200), noEdges));
  });

  // L3: undefined coercion — a config with an explicit undefined value must hash
  // identically to one omitting that key entirely.
  it('treats explicit undefined values the same as omitted keys', () => {
    const withUndefined = computeVertexConfigHash(
      { ...baseVertex, data: { url: 'https://example.com', method: 'GET', extra: undefined } },
      noEdges,
    );
    const withoutKey = computeVertexConfigHash(baseVertex, noEdges);
    expect(withUndefined).toBe(withoutKey);
  });

  // L3: manifestVersion normalisation — number 1 and string '1' must hash identically.
  it('treats numeric and string manifestVersion equivalently', () => {
    const withString = computeVertexConfigHash({ ...baseVertex, manifestVersion: '1' }, noEdges);
    const withNumber = computeVertexConfigHash(
      { ...baseVertex, manifestVersion: 1 as unknown as string },
      noEdges,
    );
    expect(withString).toBe(withNumber);
  });

  // regression guard: key-insertion-order independence across the full payload
  it('is stable regardless of top-level key insertion order', () => {
    const h1 = computeVertexConfigHash(
      { componentId: 'x', manifestVersion: '1', data: { a: 1 } },
      noEdges,
    );
    const h2 = computeVertexConfigHash(
      { manifestVersion: '1', componentId: 'x', data: { a: 1 } },
      noEdges,
    );
    expect(h1).toBe(h2);
  });

  // DTO-BUG-017: edge ordering must be deterministic via UTF-16 code-unit order
  // (NOT localeCompare, whose ordering varies by process locale/ICU). Exercise
  // mixed-case / punctuation ids where code-unit and locale orderings diverge.
  it('is edge-order-insensitive even for mixed-case / punctuation input names (DTO-BUG-017)', () => {
    const a = [
      { fromVertexId: 'B', fromOutputName: 'o', toInputName: 'Zeta' },
      { fromVertexId: 'a', fromOutputName: 'o', toInputName: 'alpha' },
      { fromVertexId: 'C', fromOutputName: 'o', toInputName: 'ALPHA-1' },
      { fromVertexId: 'd', fromOutputName: 'o', toInputName: 'alpha_2' },
    ];
    const reversed = [...a].reverse();
    expect(computeVertexConfigHash(baseVertex, a)).toBe(computeVertexConfigHash(baseVertex, reversed));
  });

  // DTO-BUG-018: a Date has no OWN enumerable keys, so it used to serialize as
  // '{}' — two configs differing only by a Date value collapsed to one digest.
  it('distinguishes configs that differ only by a Date value (DTO-BUG-018)', () => {
    const h1 = computeVertexConfigHash({ ...baseVertex, data: { when: new Date('2020-01-01T00:00:00Z') } }, noEdges);
    const h2 = computeVertexConfigHash({ ...baseVertex, data: { when: new Date('2021-06-15T00:00:00Z') } }, noEdges);
    expect(h1).not.toBe(h2);
  });

  it('hashes a Date identically to its ISO string (toJSON semantics) (DTO-BUG-018)', () => {
    const d = new Date('2020-01-01T00:00:00Z');
    const h1 = computeVertexConfigHash({ ...baseVertex, data: { when: d } }, noEdges);
    const h2 = computeVertexConfigHash({ ...baseVertex, data: { when: d.toISOString() } }, noEdges);
    expect(h1).toBe(h2);
  });

  // DTO-BUG-018: a genuine cycle must throw a typed error, not overflow the stack…
  it('throws VertexConfigHashError on a circular reference (DTO-BUG-018)', () => {
    const cyclic: Record<string, unknown> = {};
    cyclic.self = cyclic;
    expect(() => computeVertexConfigHash({ ...baseVertex, data: { cyclic } }, noEdges)).toThrow(VertexConfigHashError);
  });

  // …but a shared (non-cyclic) reference reused twice is NOT a cycle.
  it('allows a shared non-cyclic reference reused in two places (DTO-BUG-018)', () => {
    const shared = { x: 1 };
    expect(() =>
      computeVertexConfigHash({ ...baseVertex, data: { a: shared, b: shared } }, noEdges),
    ).not.toThrow();
  });

  // DTO-SEC-022: pathologically deep nesting throws a typed, catchable error
  // instead of a bare RangeError from stack overflow.
  it('throws VertexConfigHashError past MAX_HASH_DEPTH (DTO-SEC-022)', () => {
    const root: Record<string, unknown> = {};
    let cur = root;
    for (let i = 0; i < MAX_HASH_DEPTH + 50; i++) {
      const next: Record<string, unknown> = {};
      cur.a = next;
      cur = next;
    }
    expect(() => computeVertexConfigHash({ ...baseVertex, data: { root } }, noEdges)).toThrow(VertexConfigHashError);
  });

  it('hashes deeply-but-legally nested data without throwing (DTO-SEC-022)', () => {
    const root: Record<string, unknown> = {};
    let cur = root;
    for (let i = 0; i < 100; i++) {
      const next: Record<string, unknown> = {};
      cur.a = next;
      cur = next;
    }
    expect(computeVertexConfigHash({ ...baseVertex, data: { root } }, noEdges)).toMatch(/^[0-9a-f]{64}$/);
  });
});
