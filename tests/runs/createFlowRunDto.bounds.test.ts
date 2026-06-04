/**
 * Numeric-bound validation for CreateFlowRunDTO.
 *
 * Covers:
 *   - timeoutSeconds @Min(1) @Max(86400)  (shared-dto-17)
 *   - maxRetries     @Min(1) @Max(10)     (shared-dto-8)
 *
 * Audit ref: shared-dto-8 / shared-dto-17 (2026-06-04 review).
 */
import 'reflect-metadata';
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { CreateFlowRunDTO } from '../../src/runs/flowRun.entity.js';
import { RunTriggerENUM } from '../../src/shared/enums/index.js';

const base = {
  organizationId: '11111111-1111-1111-1111-111111111111',
  flowId: '6f2c7e1a-7b1d-4e1d-9f2e-2a8b1c4d6e10',
  triggeredBy: RunTriggerENUM.API,
};

async function errorsFor(field: string, value: unknown): Promise<number> {
  const inst = plainToInstance(CreateFlowRunDTO, { ...base, [field]: value });
  const errs = await validate(inst);
  // count only constraint failures on the field under test
  const fieldErr = errs.find((e) => e.property === field);
  return Object.keys(fieldErr?.constraints ?? {}).length;
}

describe('CreateFlowRunDTO.timeoutSeconds — @Min(1) @Max(86400)', () => {
  it('rejects timeoutSeconds above the 86400 ceiling', async () => {
    expect(await errorsFor('timeoutSeconds', 86400001)).toBeGreaterThan(0);
  });

  it('accepts timeoutSeconds at the 86400 ceiling', async () => {
    expect(await errorsFor('timeoutSeconds', 86400)).toBe(0);
  });

  it('accepts timeoutSeconds at the floor (1)', async () => {
    expect(await errorsFor('timeoutSeconds', 1)).toBe(0);
  });

  it('rejects timeoutSeconds below the floor (0)', async () => {
    expect(await errorsFor('timeoutSeconds', 0)).toBeGreaterThan(0);
  });
});

describe('CreateFlowRunDTO.maxRetries — @Min(1) @Max(10)', () => {
  it('rejects maxRetries above the 10 ceiling', async () => {
    expect(await errorsFor('maxRetries', 9999)).toBeGreaterThan(0);
  });

  it('accepts maxRetries at the 10 ceiling', async () => {
    expect(await errorsFor('maxRetries', 10)).toBe(0);
  });

  it('accepts maxRetries at the floor (1)', async () => {
    expect(await errorsFor('maxRetries', 1)).toBe(0);
  });

  it('rejects maxRetries below the floor (0)', async () => {
    expect(await errorsFor('maxRetries', 0)).toBeGreaterThan(0);
  });
});
