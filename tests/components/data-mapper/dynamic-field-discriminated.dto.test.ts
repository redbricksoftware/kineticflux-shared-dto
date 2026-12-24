// tests/components/data-mapper/dynamic-field-discriminated.dto.test.ts
// H10 — cross-field + discriminated-union validation

import { plainToInstance } from 'class-transformer';
import { validateSync } from 'class-validator';
import { DataMapperConfigDTO } from '../../../src/components/data-mapper/data-mapper-config.dto.js';
import { DynamicFieldDTO } from '../../../src/components/data-mapper/dynamic-field.dto.js';
import { DynamicFieldTemplateConfigDTO } from '../../../src/components/data-mapper/dynamic-field.dto.js';

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function asConfig(plain: object) {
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

// ---------------------------------------------------------------------------
// 1.  DataMapperConfigDTO — ai field required when mode === 'ai'
// ---------------------------------------------------------------------------

describe('DataMapperConfigDTO — ai field conditional requirement', () => {
  it('FAILS when mode is "ai" and ai is undefined', () => {
    const errs = validateSync(asConfig({ mode: 'ai', ai: undefined }));
    expect(errs.length).toBeGreaterThan(0);
    const aiErr = errs.find((e) => e.property === 'ai');
    expect(aiErr).toBeDefined();
  });

  it('PASSES when mode is "manual" and ai is undefined', () => {
    const errs = validateSync(asConfig({ mode: 'manual', ai: undefined }));
    expect(errs.filter((e) => e.property === 'ai')).toHaveLength(0);
  });

  it('PASSES when mode is "ai" and a valid AiConfigDTO is provided', () => {
    const errs = validateSync(
      asConfig({
        mode: 'ai',
        ai: {
          prompt: 'Map the fields',
          bindings: 'wholePayload',
          model: 'gpt-4o',
        },
      }),
    );
    expect(errs.filter((e) => e.property === 'ai')).toHaveLength(0);
  });
});

// ---------------------------------------------------------------------------
// 2.  DynamicFieldDTO — per-kind required sub-object
// ---------------------------------------------------------------------------

describe('DynamicFieldDTO — per-kind sub-object required', () => {
  // --- template ---
  it('FAILS when kind is "template" and template is undefined', () => {
    const errs = validateSync(
      asDynamicField({ kind: 'template', template: undefined }),
    );
    expect(errs.length).toBeGreaterThan(0);
    const templateErr = errs.find((e) => e.property === 'template');
    expect(templateErr).toBeDefined();
  });

  it('PASSES when kind is "template" and a valid template config is provided', () => {
    const errs = validateSync(
      asDynamicField({
        kind: 'template',
        template: { tokens: [{ kind: 'literal', value: 'hello' }] },
      }),
    );
    expect(errs.filter((e) => e.property === 'template')).toHaveLength(0);
  });

  // --- js ---
  it('FAILS when kind is "js" and js is undefined', () => {
    const errs = validateSync(
      asDynamicField({ kind: 'js', template: undefined, js: undefined }),
    );
    expect(errs.length).toBeGreaterThan(0);
    const jsErr = errs.find((e) => e.property === 'js');
    expect(jsErr).toBeDefined();
  });

  it('PASSES when kind is "js" and a valid js config is provided', () => {
    const errs = validateSync(
      asDynamicField({
        kind: 'js',
        template: undefined,
        js: { source: '$source.foo' },
      }),
    );
    expect(errs.filter((e) => e.property === 'js')).toHaveLength(0);
  });

  // --- llm ---
  it('FAILS when kind is "llm" and llm is undefined', () => {
    const errs = validateSync(
      asDynamicField({ kind: 'llm', template: undefined, llm: undefined }),
    );
    expect(errs.length).toBeGreaterThan(0);
    const llmErr = errs.find((e) => e.property === 'llm');
    expect(llmErr).toBeDefined();
  });

  it('PASSES when kind is "llm" and a valid llm config is provided', () => {
    const errs = validateSync(
      asDynamicField({
        kind: 'llm',
        template: undefined,
        llm: { prompt: 'extract the name', bindings: [], model: 'gpt-4o', temperature: 0.3 },
      }),
    );
    expect(errs.filter((e) => e.property === 'llm')).toHaveLength(0);
  });
});

// ---------------------------------------------------------------------------
// 3.  DynamicFieldTemplateConfigDTO.tokens — discriminated-union nested validation
// ---------------------------------------------------------------------------

describe('DynamicFieldTemplateConfigDTO.tokens — discriminated-union validation', () => {
  function asTemplateConfig(plain: object) {
    return plainToInstance(DynamicFieldTemplateConfigDTO, {
      tokens: [],
      ...plain,
    });
  }

  it('FAILS when a literal token is missing the value field', () => {
    const errs = validateSync(
      asTemplateConfig({ tokens: [{ kind: 'literal' /* missing value */ }] }),
    );
    expect(errs.length).toBeGreaterThan(0);
  });

  it('FAILS when a fieldRef token is missing the path field', () => {
    const errs = validateSync(
      asTemplateConfig({ tokens: [{ kind: 'fieldRef' /* missing path */ }] }),
    );
    expect(errs.length).toBeGreaterThan(0);
  });

  it('PASSES with a well-formed literal token', () => {
    const errs = validateSync(
      asTemplateConfig({ tokens: [{ kind: 'literal', value: 'hello' }] }),
    );
    expect(errs).toHaveLength(0);
  });

  it('PASSES with a well-formed fieldRef token', () => {
    const errs = validateSync(
      asTemplateConfig({ tokens: [{ kind: 'fieldRef', path: '$.user.name' }] }),
    );
    expect(errs).toHaveLength(0);
  });

  it('PASSES with a mixed well-formed token array', () => {
    const errs = validateSync(
      asTemplateConfig({
        tokens: [
          { kind: 'literal', value: 'Hello, ' },
          { kind: 'fieldRef', path: '$.user.name' },
          { kind: 'literal', value: '!' },
        ],
      }),
    );
    expect(errs).toHaveLength(0);
  });
});

describe('what a template or a prompt refers to (shared-dto-003-02)', () => {
  const template = (path: string) => validateSync(asDynamicField({ template: { tokens: [{ kind: 'fieldRef', path }] } }));
  const llm = (path: string) => validateSync(asDynamicField({ kind: 'llm', template: undefined, llm: { prompt: `{{${path}}}`, bindings: [path] } }));

  it.each(['$', '$.a[0].b', "$['first-name']", '$dynamic.total'])('%s can be read', (path) => {
    expect([...template(path), ...llm(path)]).toEqual([]);
  });

  it.each(['$.items[*].sku', 'name', '$.first-name', '$dynamic', '$dynamic.', '$.a.__proto__'])('%s cannot', (path) => {
    expect([template(path).length, llm(path).length]).toEqual([1, 1]);
  });
});
