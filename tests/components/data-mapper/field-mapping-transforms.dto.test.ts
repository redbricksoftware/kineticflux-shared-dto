import 'reflect-metadata';
import { plainToInstance } from 'class-transformer';
import { validateSync } from 'class-validator';
import { DataMapperConfigDTO } from '../../../src/components/data-mapper/data-mapper-config.dto.js';

function validateTransforms(transforms: unknown) {
  const config = {
    mode: 'manual',
    source: { kind: 'json' },
    target: { kind: 'json' },
    mappings: [{ id: 'm1', scope: '$', sourcePath: '$.a', targetPath: '$.b', transforms }],
    dynamicFields: [],
    outputMode: 'single',
    errorMode: 'emitEmpty',
    cacheMode: 'byHash',
  };
  return validateSync(plainToInstance(DataMapperConfigDTO, config));
}

// shared-dto-003-01: an invalid step used to save and then fail, or silently emit null, at run time.
describe('DataMapperConfigDTO transform steps', () => {
  it('accepts the steps the editor writes', () => {
    expect(
      validateTransforms([
        { kind: 'builtin', op: 'TRIM', args: {} },
        { kind: 'builtin', op: 'REGEX_REPLACE', args: { pattern: 'a', replacement: 'b' } },
        { kind: 'js', source: 'return value;' },
      ]),
    ).toHaveLength(0);
  });

  it('accepts JS up to the 10,000 characters the runner executes, and no more', () => {
    expect(validateTransforms([{ kind: 'js', source: 'x'.repeat(10_000) }])).toHaveLength(0);
    expect(validateTransforms([{ kind: 'js', source: 'x'.repeat(10_001) }]).length).toBeGreaterThan(0);
  });

  it.each([
    ['an unknown op', { kind: 'builtin', op: 'TRIMM' }],
    ['a missing kind', { op: 'TRIM' }],
    ['an unknown kind', { kind: 'python', source: 'x' }],
    ['a null step', null],
    ['a string step', 'TRIM'],
    ['a js step without source', { kind: 'js' }],
  ])('rejects %s', (_label, step) => {
    expect(validateTransforms([step]).length).toBeGreaterThan(0);
  });
});
