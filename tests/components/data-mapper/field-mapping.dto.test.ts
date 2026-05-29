import { plainToInstance } from 'class-transformer';
import { validateSync } from 'class-validator';

import { FieldMappingDTO } from '../../../src/components/data-mapper/field-mapping.dto.js';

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
  ])('rejects malformed path %s', (targetPath) => {
    const errs = validateSync(asDto({ sourcePath: '$.x', targetPath }));
    expect(errs.length).toBeGreaterThan(0);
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
