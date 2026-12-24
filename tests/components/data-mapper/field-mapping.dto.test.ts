import { plainToInstance } from 'class-transformer';
import { validateSync } from 'class-validator';
import { formatDataPath, parseDataPath } from '../../../src/components/data-mapper/dataPath.js';

import { FieldMappingDTO } from '../../../src/components/data-mapper/field-mapping.dto.js';
import { DynamicFieldDTO } from '../../../src/components/data-mapper/dynamic-field.dto.js';

function asDto(plain: object) {
  return plainToInstance(FieldMappingDTO, {
    id: 'm1',
    scope: '$',
    sourcePath: '$.x',
    targetPath: '$.y',
    transforms: [],
    ...plain,
  });
}

describe('FieldMappingDTO path validation', () => {
  it.each([
    ['$', '$.foo'],
    ['$', '$.foo.bar'],
    ['$', '$.items[0]'],
    ['$', '$.items[0].sku'],
    ['$', '$'],
    ['$', '$.a.b.c.d.e'],
    ['$', '$.a[0][1][2]'],
    ['$', '$._underscore'],
    ['$', '$.$dollar'],
  ])('accepts valid paths scope=%s targetPath=%s', (scope, targetPath) => {
    const errs = validateSync(asDto({ scope, sourcePath: '$.x', targetPath }));
    expect(errs).toHaveLength(0);
  });

  it.each([
    '$.__proto__.isAdmin',
    '$.constructor.prototype.hacked',
    '$.foo.prototype.polluted',
    '$.__proto__',
    '$.constructor',
    '$.prototype',
    '$.a.__proto__.b',
  ])('rejects forbidden targetPath %s', (targetPath) => {
    const errs = validateSync(asDto({ sourcePath: '$.x', targetPath }));
    expect(errs.length).toBeGreaterThan(0);
    expect(JSON.stringify(errs)).toMatch(/forbidden|targetPath/);
  });

  it.each([
    '$.__proto__.isAdmin',
    '$.constructor.foo',
    '$.prototype.bar',
  ])('rejects forbidden sourcePath %s', (sourcePath) => {
    const errs = validateSync(asDto({ sourcePath, targetPath: '$.y' }));
    expect(errs.length).toBeGreaterThan(0);
    expect(JSON.stringify(errs)).toMatch(/forbidden|sourcePath/);
  });

  it.each([
    'not-a-jsonpath',
    'foo',
    '$.',
    '$.foo.',
    '$..foo',
    '$.foo[]',
    '$.foo[abc]',
    '$.1starts-with-digit',
    '$.foo-bar',
    '$["foo-bar"]',
    "$['foo-bar'",
    "$['it's']",
    "$['a\\nb']",
    "$['a{b']",
    "$['constructor']",
    "$.a['__proto__'].b",
  ])('rejects malformed path %s', (targetPath) => {
    const errs = validateSync(asDto({ sourcePath: '$.x', targetPath }));
    expect(errs.length).toBeGreaterThan(0);
  });

  it.each(["$['first-name']", "$.a['content type'][0]['1st']", "$['it\\'s']", "$['']", '$.constructor$', "$['constructor-x']"])('accepts %s (shared-dto-003-03)', (path) => {
    expect(validateSync(asDto({ sourcePath: path, targetPath: path }))).toEqual([]);
    expect(formatDataPath(parseDataPath(path))).toBe(path);
  });

  it('accepts a fully-formed mapping with empty transforms', () => {
    const errs = validateSync(
      asDto({
        id: 'mapping-123',
        scope: '$',
        sourcePath: '$.lineItems[0].sku',
        targetPath: '$.items[0].productCode',
        transforms: [],
      }),
    );
    expect(errs).toHaveLength(0);
  });

  it('rejects when id is missing', () => {
    // plainToInstance + validateSync — id is required (@IsString), missing means it fails.
    const dto = plainToInstance(FieldMappingDTO, {
      scope: '$',
      sourcePath: '$.x',
      targetPath: '$.y',
      transforms: [],
    });
    const errs = validateSync(dto);
    expect(errs.length).toBeGreaterThan(0);
    expect(errs.some((e) => e.property === 'id')).toBe(true);
  });

  it('rejects when transforms is not an array', () => {
    const dto = plainToInstance(FieldMappingDTO, {
      id: 'm1',
      scope: '$',
      sourcePath: '$.x',
      targetPath: '$.y',
      transforms: 'not-an-array',
    });
    const errs = validateSync(dto);
    expect(errs.length).toBeGreaterThan(0);
    expect(errs.some((e) => e.property === 'transforms')).toBe(true);
  });
});

// ---------------------------------------------------------------------------
// RUN-SEC-017 (shared-dto half) — bounded array-index digits + targetPath
// @MaxLength, mirroring the runner's jsonPathWrite MAX_ARRAY_INDEX=10_000 cap
// so the DTO edge rejects the same absurd-index shape the runtime cap guards.
// ---------------------------------------------------------------------------
describe('FieldMappingDTO PATH_REGEX array-index bound (RUN-SEC-017)', () => {
  it.each([
    '$.items[0]',
    '$.items[1]',
    '$.items[9999]',
    '$.items[10000]', // exactly the runner's MAX_ARRAY_INDEX — must stay valid
    '$.items[999999]', // 6 digits — still within the DTO bound
  ])('accepts a targetPath with a bounded array index: %s', (targetPath) => {
    const errs = validateSync(asDto({ targetPath }));
    expect(errs).toHaveLength(0);
  });

  it.each([
    '$.items[1000000]', // 7 digits — over the bound
    '$.x[2000000000]', // the exact OOM shape from the finding (~16GB alloc)
    '$.x[99999999999999]',
  ])('rejects a targetPath with an absurd array index: %s', (targetPath) => {
    const errs = validateSync(asDto({ targetPath }));
    expect(errs.length).toBeGreaterThan(0);
    expect(JSON.stringify(errs)).toMatch(/targetPath/);
  });

  it('rejects an absurd array index in sourcePath too (shared PATH_REGEX)', () => {
    const errs = validateSync(asDto({ sourcePath: '$.x[2000000000]' }));
    expect(errs.length).toBeGreaterThan(0);
  });

  it('rejects an absurd array index in scope too (shared PATH_REGEX)', () => {
    const errs = validateSync(asDto({ scope: '$.x[2000000000]', sourcePath: '$.x', targetPath: '$.y' }));
    expect(errs.length).toBeGreaterThan(0);
  });

  it('accepts a targetPath at exactly the 256-char MaxLength boundary', () => {
    // 256 chars total: '$' (1) + 126 '.a' segments (252) + one '.ab' segment (3) = 256.
    const targetPath = '$' + '.a'.repeat(126) + '.ab';
    expect(targetPath).toHaveLength(256);
    const errs = validateSync(asDto({ targetPath }));
    expect(errs).toHaveLength(0);
  });

  it('rejects a targetPath over the 256-char MaxLength boundary', () => {
    const targetPath = '$' + '.a'.repeat(128); // 1 + 128*2 = 257 chars
    expect(targetPath).toHaveLength(257);
    const errs = validateSync(asDto({ targetPath }));
    expect(errs.length).toBeGreaterThan(0);
    expect(errs.some((e) => e.property === 'targetPath')).toBe(true);
  });
});

// ---------------------------------------------------------------------------
// DynamicFieldDTO.scope — prototype-pollution guard (M6)
// ---------------------------------------------------------------------------

function asDynamicField(plain: object) {
  return plainToInstance(DynamicFieldDTO, {
    id: 'f1',
    name: 'myField',
    scope: '$',
    outputType: 'string',
    kind: 'template',
    template: { tokens: [] },
    ...plain,
  });
}

describe('DynamicFieldDTO scope path validation (M6)', () => {
  it.each(['$.user.name', '$.items[0].sku', '$', '$.a.b.c'])('accepts a valid scope: %s', (scope) => {
    const errs = validateSync(asDynamicField({ scope }));
    expect(errs.filter((e) => e.property === 'scope')).toHaveLength(0);
  });

  it.each([
    '$.__proto__.polluted',
    '$.__proto__',
    '$.constructor.prototype.hacked',
    '$.constructor',
    '$.foo.prototype.bar',
    '$.prototype',
    '$.a.__proto__.b',
  ])('rejects forbidden scope: %s', (scope) => {
    const errs = validateSync(asDynamicField({ scope }));
    const scopeErrs = errs.filter((e) => e.property === 'scope');
    expect(scopeErrs.length).toBeGreaterThan(0);
    expect(JSON.stringify(scopeErrs)).toMatch(/forbidden|scope/i);
  });
});

describe('scope of a nested array (runner-009-07)', () => {
  const errorsOf = (scope: string) => [
    validateSync(asDto({ scope })),
    validateSync(plainToInstance(DynamicFieldDTO, {
      id: 'f1', name: 'n', scope, outputType: 'string', kind: 'js', js: { source: '1' },
    })),
  ];

  it.each(['$', '$.items', '$.items[]', '$.order.lines[0].parts[]'])('accepts %s', (scope) => {
    expect(errorsOf(scope)).toEqual([[], []]);
  });

  it.each(['$[]', '$.a[].b', '$.a[][]', '$.__proto__[]', '$.a[1234567][]', 'a[]'])('rejects %s', (scope) => {
    for (const errors of errorsOf(scope)) expect(JSON.stringify(errors)).toContain("like '$.items[]'");
  });

  it('a source or target path cannot have the "[]"', () => {
    expect(validateSync(asDto({ sourcePath: '$.items[]' }))).toHaveLength(1);
    expect(validateSync(asDto({ targetPath: '$.items[]' }))).toHaveLength(1);
  });
});

it('takes 50 transforms, and says so for more (runner-009-02)', () => {
  const transforms = (n: number) => Array.from({ length: n }, () => ({ kind: 'builtin', op: 'TRIM', args: {} }));
  expect(validateSync(asDto({ transforms: transforms(50) }))).toEqual([]);
  expect(JSON.stringify(validateSync(asDto({ transforms: transforms(51) })))).toContain('at most 50 transforms');
});
