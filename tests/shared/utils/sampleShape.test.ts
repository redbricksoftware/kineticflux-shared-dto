import {
  JSON_SHAPE_MAX_DEPTH,
  JSON_SHAPE_MAX_EXAMPLES,
  JSON_SHAPE_MAX_EXAMPLE_STRING_CHARS,
  JSON_SHAPE_MAX_KEYS_PER_LEVEL,
  inferJsonShape,
  mergeJsonShapes,
} from '../../../src/shared/utils/sampleShape.js';

describe('inferJsonShape', () => {
  it('describes a flat object with scalar types and examples', () => {
    const shape = inferJsonShape({ name: 'Jane', age: 34, active: true, note: null });
    expect(shape.types).toEqual(['object']);
    expect(shape.children?.name?.types).toEqual(['string']);
    expect(shape.children?.name?.examples).toEqual(['Jane']);
    expect(shape.children?.age?.types).toEqual(['number']);
    expect(shape.children?.active?.types).toEqual(['boolean']);
    expect(shape.children?.note?.types).toEqual(['null']);
  });

  it('recurses into nested objects', () => {
    const shape = inferJsonShape({ person: { legalName: { formattedName: 'Doe, Jane' } } });
    expect(shape.children?.person?.children?.legalName?.children?.formattedName?.examples)
      .toEqual(['Doe, Jane']);
  });

  it('merges array element shapes into one items node and unions their types', () => {
    const shape = inferJsonShape({ emails: [{ emailUri: 'a@b.c' }, { emailUri: 'd@e.f', primary: true }] });
    const items = shape.children?.emails?.items;
    expect(shape.children?.emails?.types).toEqual(['array']);
    expect(items?.children?.emailUri?.types).toEqual(['string']);
    // `primary` is absent from the first element ⇒ optional across the merged item shape.
    expect(items?.children?.primary?.optional).toBe(true);
  });

  // A heterogeneous array is the case the object-only denominator got wrong:
  // `x` occurs in ONE of six elements, so the field picker must not offer
  // `arr[].x` as a field that is always there.
  it('marks an element field optional when only some array elements are objects', () => {
    const shape = inferJsonShape({ arr: [1, 'a', null, { x: 1 }, [2], true] });
    expect(shape.children?.arr?.items?.children?.x?.optional).toBe(true);
  });

  it('records at most JSON_SHAPE_MAX_EXAMPLES examples per node', () => {
    const shape = inferJsonShape({ vals: ['a', 'b', 'c', 'd', 'e'] });
    expect(shape.children?.vals?.items?.examples.length).toBeLessThanOrEqual(JSON_SHAPE_MAX_EXAMPLES);
  });

  it('truncates long string examples and flags the node', () => {
    const long = 'z'.repeat(400);
    const shape = inferJsonShape({ blob: long });
    const node = shape.children?.blob;
    expect((node?.examples[0] as string).length).toBe(JSON_SHAPE_MAX_EXAMPLE_STRING_CHARS + 1); // + the ellipsis
    expect(node?.truncated).toBe(true);
  });

  it('stops at JSON_SHAPE_MAX_DEPTH and marks the node truncated', () => {
    let deep: Record<string, unknown> = { leaf: 1 };
    for (let i = 0; i < JSON_SHAPE_MAX_DEPTH + 4; i++) deep = { nest: deep };
    const shape = inferJsonShape(deep);
    let node = shape;
    let depth = 0;
    while (node.children?.nest) { node = node.children.nest; depth++; }
    expect(depth).toBeLessThanOrEqual(JSON_SHAPE_MAX_DEPTH);
    expect(node.truncated).toBe(true);
  });

  it('caps keys per object level and flags the node', () => {
    const wide: Record<string, number> = {};
    for (let i = 0; i < JSON_SHAPE_MAX_KEYS_PER_LEVEL + 25; i++) wide[`k${i}`] = i;
    const shape = inferJsonShape(wide);
    expect(Object.keys(shape.children ?? {})).toHaveLength(JSON_SHAPE_MAX_KEYS_PER_LEVEL);
    expect(shape.truncated).toBe(true);
  });

  // Sample payloads are user-pasted JSON. `JSON.parse` makes `__proto__` a real
  // own property, and assigning it onto a plain `{}` fires Object.prototype's
  // setter instead: the key vanishes AND the children map's prototype becomes a
  // shape node, so `children.types`/`children.examples` resolve to phantom
  // fields in the picker tree.
  it('keeps a __proto__ key as a real field without corrupting the children map', () => {
    const hostile = JSON.parse('{"__proto__": {"evil": 1}, "ok": 2}') as Record<string, unknown>;
    const shape = inferJsonShape(hostile);
    expect(Object.keys(shape.children ?? {}).sort()).toEqual(['__proto__', 'ok']);
    expect((shape.children as unknown as Record<string, unknown>).types).toBeUndefined();
  });

  it('never throws on hostile input', () => {
    expect(() => inferJsonShape(undefined)).not.toThrow();
    expect(() => inferJsonShape([null, 1, 'a', { x: [[[]]] }])).not.toThrow();
    expect(inferJsonShape(undefined).types).toEqual(['undefined']);
  });
});

describe('mergeJsonShapes', () => {
  it('marks a field absent from one shape as optional', () => {
    const merged = mergeJsonShapes([
      inferJsonShape({ a: 1, b: 2 }),
      inferJsonShape({ a: 1 }),
    ]);
    expect(merged.children?.a?.optional).toBeUndefined();
    expect(merged.children?.b?.optional).toBe(true);
  });

  it('marks a child optional when a sibling shape is not an object at all', () => {
    const merged = mergeJsonShapes([inferJsonShape({ a: 1 }), inferJsonShape(5)]);
    expect(merged.types).toEqual(['number', 'object']);
    expect(merged.children?.a?.optional).toBe(true);
  });

  it('unions conflicting scalar types', () => {
    const merged = mergeJsonShapes([inferJsonShape({ id: 1 }), inferJsonShape({ id: 'x' })]);
    expect(merged.children?.id?.types.sort()).toEqual(['number', 'string']);
  });

  it('merges nested children and array item shapes', () => {
    const merged = mergeJsonShapes([
      inferJsonShape({ w: { emails: [{ emailUri: 'a@b.c' }] } }),
      inferJsonShape({ w: { emails: [{ label: 'work' }] } }),
    ]);
    const items = merged.children?.w?.children?.emails?.items;
    expect(items?.children?.emailUri?.optional).toBe(true);
    expect(items?.children?.label?.optional).toBe(true);
  });

  it('concatenates examples up to the cap and dedupes', () => {
    const merged = mergeJsonShapes([
      inferJsonShape({ s: 'a' }), inferJsonShape({ s: 'b' }),
      inferJsonShape({ s: 'c' }), inferJsonShape({ s: 'd' }),
    ]);
    expect(merged.children?.s?.examples).toEqual(['a', 'b', 'c']);
  });

  it('propagates the truncated flag from any input', () => {
    const merged = mergeJsonShapes([inferJsonShape({ s: 'a' }), inferJsonShape({ s: 'z'.repeat(400) })]);
    expect(merged.children?.s?.truncated).toBe(true);
  });

  it('returns an empty-object shape for no inputs', () => {
    expect(mergeJsonShapes([])).toEqual({ types: [], examples: [] });
  });

  it('carries a __proto__ key through the merge without corrupting the children map', () => {
    const merged = mergeJsonShapes([
      inferJsonShape(JSON.parse('{"__proto__": {"a": 1}, "ok": 2}')),
      inferJsonShape(JSON.parse('{"__proto__": {"b": 2}}')),
    ]);
    expect(Object.keys(merged.children ?? {}).sort()).toEqual(['__proto__', 'ok']);
    expect((merged.children as unknown as Record<string, unknown>).types).toBeUndefined();
    expect(merged.children?.ok?.optional).toBe(true);
  });
});
