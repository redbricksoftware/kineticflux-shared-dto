// tests/cost/money-string-format.test.ts
// L6 — format-validate money string fields

import 'reflect-metadata';
import { validateSync } from 'class-validator';
import { plainToInstance } from 'class-transformer';
import {
  CostEstimateVertexDTO,
  CostEstimateTotalsDTO,
} from '../../src/cost/cost-estimate.dto.js';

function vertexViolations(payload: unknown) {
  const dto = plainToInstance(CostEstimateVertexDTO, payload);
  const errs = validateSync(dto as object, { whitelist: true });
  return errs.map((e) => ({ property: e.property, constraints: e.constraints }));
}

function totalsViolations(payload: unknown) {
  const dto = plainToInstance(CostEstimateTotalsDTO, payload);
  const errs = validateSync(dto as object, { whitelist: true });
  return errs.map((e) => ({ property: e.property, constraints: e.constraints }));
}

const validBase = {
  vertexId: 'v1',
  componentName: 'HttpRequest',
  resolvedModelId: null,
};

describe('CostEstimateVertexDTO — money-string format (L6)', () => {
  it('accepts valid decimal USD strings', () => {
    const v = vertexViolations({
      ...validBase,
      lowUsd: '0.000001',
      expectedUsd: '0.000002',
      highUsd: '1234.567890',
    });
    expect(v.filter((e) => ['lowUsd', 'expectedUsd', 'highUsd'].includes(e.property))).toHaveLength(0);
  });

  it('accepts whole-number USD strings (no decimal point)', () => {
    const v = vertexViolations({
      ...validBase,
      lowUsd: '0',
      expectedUsd: '1',
      highUsd: '999',
    });
    expect(v.filter((e) => ['lowUsd', 'expectedUsd', 'highUsd'].includes(e.property))).toHaveLength(0);
  });

  it('rejects a non-numeric lowUsd string', () => {
    const v = vertexViolations({
      ...validBase,
      lowUsd: 'not-a-number',
      expectedUsd: '0.000002',
      highUsd: '0.000003',
    });
    const err = v.find((e) => e.property === 'lowUsd');
    expect(err).toBeDefined();
  });

  it('rejects a negative USD string', () => {
    const v = vertexViolations({
      ...validBase,
      lowUsd: '-1.5',
      expectedUsd: '0.000002',
      highUsd: '0.000003',
    });
    const err = v.find((e) => e.property === 'lowUsd');
    expect(err).toBeDefined();
  });
});

describe('CostEstimateTotalsDTO — money-string format (L6)', () => {
  it('accepts valid decimal USD strings', () => {
    const v = totalsViolations({
      lowUsd: '0.000001',
      expectedUsd: '10.50',
      highUsd: '999.999999',
    });
    expect(v).toHaveLength(0);
  });

  it('rejects a non-numeric expectedUsd string', () => {
    const v = totalsViolations({
      lowUsd: '0.01',
      expectedUsd: 'abc',
      highUsd: '0.02',
    });
    const err = v.find((e) => e.property === 'expectedUsd');
    expect(err).toBeDefined();
  });

  it('rejects a negative USD string', () => {
    const v = totalsViolations({
      lowUsd: '-0.01',
      expectedUsd: '0.02',
      highUsd: '0.03',
    });
    const err = v.find((e) => e.property === 'lowUsd');
    expect(err).toBeDefined();
  });
});
