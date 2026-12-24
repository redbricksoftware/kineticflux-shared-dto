// shared-dto-03-F3: AiConfigDTO had zero tests, allowing the broken dual-@ValidateIf bypass
// on `bindings` to go undetected. This file adds coverage for both branches and the
// rejection of non-string-array / object bindings.
import 'reflect-metadata';
import { validateSync } from 'class-validator';
import { plainToInstance } from 'class-transformer';
import { AiConfigDTO } from '../../../src/components/data-mapper/ai-config.dto.js';

function validate(payload: Record<string, unknown>) {
  return validateSync(plainToInstance(AiConfigDTO, payload));
}

const BASE = { prompt: 'extract fields', model: 'claude-3-5-haiku-20241022' };

describe('AiConfigDTO — bindings validation (shared-dto-03-F1)', () => {
  it("accepts the literal 'wholePayload'", () => {
    const errors = validate({ ...BASE, bindings: 'wholePayload' });
    expect(errors).toHaveLength(0);
  });

  it('accepts a non-empty string array of field paths', () => {
    const errors = validate({ ...BASE, bindings: ['$.field.a', "$['field-b']"] });
    expect(errors).toHaveLength(0);
  });

  it('accepts an empty string array', () => {
    // An empty array is a valid (if vacuous) field-path list; callers may send it.
    const errors = validate({ ...BASE, bindings: [] });
    expect(errors).toHaveLength(0);
  });

  it('rejects a plain object (non-array, non-wholePayload)', () => {
    const errors = validate({ ...BASE, bindings: { someField: 'foo' } });
    expect(errors.length).toBeGreaterThan(0);
    const bindingsError = errors.find((e) => e.property === 'bindings');
    expect(bindingsError).toBeDefined();
  });

  it('rejects a number', () => {
    const errors = validate({ ...BASE, bindings: 42 });
    expect(errors.length).toBeGreaterThan(0);
    const bindingsError = errors.find((e) => e.property === 'bindings');
    expect(bindingsError).toBeDefined();
  });

  it('rejects an array containing non-strings', () => {
    const errors = validate({ ...BASE, bindings: ['$.field.a', 99] });
    expect(errors.length).toBeGreaterThan(0);
    const bindingsError = errors.find((e) => e.property === 'bindings');
    expect(bindingsError).toBeDefined();
  });

  it.each(['$.__proto__.isAdmin', '$.a[', "$['a"])('rejects an array with a text that is no path: %s (shared-dto-003-02)', (path) => {
    const errors = validate({ ...BASE, bindings: ['$.field.a', path] });
    expect(errors.map((e) => e.property)).toEqual(['bindings']);
    expect(Object.values(errors[0]?.constraints ?? {}).join()).toMatch(/array of field paths/);
  });

  it('rejects an arbitrary string (not wholePayload)', () => {
    const errors = validate({ ...BASE, bindings: 'WHOLE_PAYLOAD_TYPO' });
    expect(errors.length).toBeGreaterThan(0);
    const bindingsError = errors.find((e) => e.property === 'bindings');
    expect(bindingsError).toBeDefined();
  });
});
