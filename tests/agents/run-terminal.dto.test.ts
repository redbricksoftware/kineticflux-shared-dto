import 'reflect-metadata';
import { validateSync } from 'class-validator';
import { plainToInstance } from 'class-transformer';
import { RunTerminalDto } from '../../src/agents/dto/run-terminal.dto.js';
import { RunStatusENUM } from '../../src/shared/enums/flowRun.enum.js';

function violations(payload: unknown) {
  const dto = plainToInstance(RunTerminalDto, payload);
  const errs = validateSync(dto as object, { whitelist: true });
  return errs.map((e) => ({ property: e.property, constraints: e.constraints }));
}

const validPayload = { status: RunStatusENUM.SUCCEEDED };

describe('RunTerminalDto — terminal-status contract (H11)', () => {
  it('accepts SUCCEEDED', () => {
    expect(violations({ status: RunStatusENUM.SUCCEEDED })).toEqual([]);
  });

  it('accepts FAILED', () => {
    expect(violations({ status: RunStatusENUM.FAILED })).toEqual([]);
  });

  it('accepts TIMED_OUT', () => {
    expect(violations({ status: RunStatusENUM.TIMED_OUT })).toEqual([]);
  });

  it('accepts CANCELLED', () => {
    expect(violations({ status: RunStatusENUM.CANCELLED })).toEqual([]);
  });

  it('rejects QUEUED (non-terminal)', () => {
    const v = violations({ status: RunStatusENUM.QUEUED });
    expect(v.length).toBeGreaterThan(0);
    expect(v[0]?.property).toBe('status');
  });

  it('rejects RUNNING (non-terminal)', () => {
    const v = violations({ status: RunStatusENUM.RUNNING });
    expect(v.length).toBeGreaterThan(0);
    expect(v[0]?.property).toBe('status');
  });

  it('accepts an optional result object', () => {
    expect(violations({ ...validPayload, result: { key: 'value' } })).toEqual([]);
  });

  it('accepts an optional error object', () => {
    expect(
      violations({ ...validPayload, error: { type: 'COMPONENT_ERROR', message: 'boom' } }),
    ).toEqual([]);
  });

  it('rejects an error object with a missing type field (nested validation — L11)', () => {
    const v = violations({ ...validPayload, error: { message: 'boom' } });
    expect(v.length).toBeGreaterThan(0);
    const errViolation = v.find((e) => e.property === 'error');
    expect(errViolation).toBeDefined();
  });

  it('rejects an error object with a missing message field (nested validation — L11)', () => {
    const v = violations({ ...validPayload, error: { type: 'COMPONENT_ERROR' } });
    expect(v.length).toBeGreaterThan(0);
    const errViolation = v.find((e) => e.property === 'error');
    expect(errViolation).toBeDefined();
  });

  it('rejects an error object with a non-string type (nested validation — L11)', () => {
    const v = violations({ ...validPayload, error: { type: 42, message: 'boom' } });
    expect(v.length).toBeGreaterThan(0);
    const errViolation = v.find((e) => e.property === 'error');
    expect(errViolation).toBeDefined();
  });

  it('accepts an error object with optional stack field', () => {
    expect(
      violations({
        ...validPayload,
        error: { type: 'COMPONENT_ERROR', message: 'boom', stack: 'Error: boom\n    at ...' },
      }),
    ).toEqual([]);
  });

  // DTO-SEC-011: stack lands in FlowRun.error (served to external webhook pollers)
  // and must be bounded so an unbounded blob cannot bloat the error jsonb.
  it('accepts a stack at the 8192-char cap', () => {
    const v = violations({
      ...validPayload,
      error: { type: 'COMPONENT_ERROR', message: 'boom', stack: 's'.repeat(8192) },
    });
    expect(v.find((e) => e.property === 'error')).toBeUndefined();
  });

  it('rejects a stack exceeding the 8192-char cap (nested validation)', () => {
    const v = violations({
      ...validPayload,
      error: { type: 'COMPONENT_ERROR', message: 'boom', stack: 's'.repeat(8193) },
    });
    expect(v.length).toBeGreaterThan(0);
    expect(v.find((e) => e.property === 'error')).toBeDefined();
  });

  it('takes the attempt and whether a repeat is safe, and does without them', () => {
    const report = { ...validPayload, retryable: false, attempt: 2 };
    const dto = plainToInstance(RunTerminalDto, report);
    expect(validateSync(dto, { whitelist: true, forbidNonWhitelisted: true })).toEqual([]);
    expect(dto).toMatchObject(report);
    expect(violations(validPayload)).toEqual([]);
  });

  it.each([{ retryable: 'yes' }, { attempt: 0 }, { attempt: 1.5 }, { attempt: '2' }])('refuses %j', (field) => {
    expect(violations({ ...validPayload, ...field }).map((v) => v.property)).toEqual(Object.keys(field));
  });
});
