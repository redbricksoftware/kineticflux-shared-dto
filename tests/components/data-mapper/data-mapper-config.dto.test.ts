import { plainToInstance } from 'class-transformer';
import { validateSync } from 'class-validator';
import { DataMapperConfigDTO } from '../../../src/components/data-mapper/data-mapper-config.dto.js';

function asDto(plain: object) {
  return plainToInstance(DataMapperConfigDTO, {
    mode: 'manual',
    source: { kind: 'json' },
    target: { kind: 'json' },
    mappings: [],
    dynamicFields: [],
    outputMode: 'single',
    errorMode: 'fail',
    cacheMode: 'byHash',
    ...plain,
  });
}

describe('DataMapperConfigDTO nested mapping validation', () => {
  it('accepts a config with valid mappings', () => {
    const errs = validateSync(
      asDto({
        mappings: [{ id: 'm1', scope: '$', sourcePath: '$.foo', targetPath: '$.bar', transforms: [] }],
      }),
    );
    expect(errs).toHaveLength(0);
  });

  it('rejects a config with __proto__ in a mapping targetPath', () => {
    const errs = validateSync(
      asDto({
        mappings: [
          { id: 'm1', scope: '$', sourcePath: '$.foo', targetPath: '$.__proto__.isAdmin', transforms: [] },
        ],
      }),
    );
    expect(errs.length).toBeGreaterThan(0);
    expect(JSON.stringify(errs)).toMatch(/forbidden/);
    expect(JSON.stringify(errs)).toMatch(/targetPath/);
  });

  it('rejects a config with constructor in a mapping sourcePath', () => {
    const errs = validateSync(
      asDto({
        mappings: [
          { id: 'm1', scope: '$', sourcePath: '$.constructor.prototype', targetPath: '$.x', transforms: [] },
        ],
      }),
    );
    expect(errs.length).toBeGreaterThan(0);
    expect(JSON.stringify(errs)).toMatch(/forbidden/);
  });

  it('reports the mapping array index in the error path', () => {
    const errs = validateSync(
      asDto({
        mappings: [
          { id: 'm1', scope: '$', sourcePath: '$.a', targetPath: '$.b', transforms: [] },
          { id: 'm2', scope: '$', sourcePath: '$.c', targetPath: '$.__proto__.x', transforms: [] },
        ],
      }),
      { stopAtFirstError: false },
    );
    expect(JSON.stringify(errs)).toMatch(/targetPath/);
  });

  it('rejects an unknown mode', () => {
    const errs = validateSync(asDto({ mode: 'mystery' as 'manual' }));
    expect(errs.length).toBeGreaterThan(0);
  });

  it('rejects an unknown errorMode', () => {
    const errs = validateSync(asDto({ errorMode: 'silent' as 'fail' }));
    expect(errs.length).toBeGreaterThan(0);
  });

  it('rejects a non-empty dynamicFields in Phase 1 (matches the never[] type)', () => {
    const errs = validateSync(asDto({ dynamicFields: ['rogue'] as never[] }));
    expect(errs.length).toBeGreaterThan(0);
    expect(JSON.stringify(errs)).toMatch(/dynamicFields/);
  });
});

describe('DataMapperConfigDTO fallbackPayload @MaxJsonSize (N16)', () => {
  it('accepts a fallbackPayload within 64 KiB', () => {
    const smallPayload = { data: 'x'.repeat(100) };
    const errs = validateSync(
      asDto({ errorMode: 'fallback', fallbackPayload: smallPayload }),
    );
    expect(errs.filter((e) => e.property === 'fallbackPayload')).toHaveLength(0);
  });

  it('rejects a fallbackPayload exceeding 64 KiB', () => {
    const hugePayload = { data: 'x'.repeat(64 * 1024 + 1) };
    const errs = validateSync(
      asDto({ errorMode: 'fallback', fallbackPayload: hugePayload }),
    );
    const fieldErrs = errs.filter((e) => e.property === 'fallbackPayload');
    expect(fieldErrs.length).toBeGreaterThan(0);
  });

  it('accepts an omitted fallbackPayload (optional)', () => {
    const errs = validateSync(asDto({ errorMode: 'fail' }));
    expect(errs.filter((e) => e.property === 'fallbackPayload')).toHaveLength(0);
  });
});

describe('DataMapperConfigDTO limits (runner-009-02)', () => {
  const mapping = { id: 'm', scope: '$', sourcePath: '$.a', targetPath: '$.b', transforms: [] };
  const field = { id: 'f', name: 'n', scope: '$', outputType: 'string', kind: 'js', js: { source: '1' } };
  it.each([
    ['mappings', mapping, 1000, 'at most 1000 mappings'],
    ['dynamicFields', field, 200, 'at most 200 dynamic fields'],
  ])('%s', (key, entry, max, message) => {
    expect(validateSync(asDto({ [key]: Array(max).fill(entry) }))).toEqual([]);
    expect(JSON.stringify(validateSync(asDto({ [key]: Array(max + 1).fill(entry) })))).toContain(message);
  });
});

it.each([undefined, 'always', 'byHash'])('takes a config whose cacheMode is %s (runner-008-13)', (cacheMode) => {
  expect(validateSync(asDto({ cacheMode }))).toEqual([]);
});
