// tests/cost/cost-estimate-response.dto.test.ts
// M8 — perVertex must be an array

import 'reflect-metadata';
import { validate } from 'class-validator';
import { plainToInstance } from 'class-transformer';
import { CostEstimateResponseDTO, CostEstimateVertexDTO, CostEstimateTotalsDTO } from '../../src/cost/cost-estimate.dto.js';

const validVertex: Partial<CostEstimateVertexDTO> = {
  vertexId: 'v1',
  componentName: 'HttpRequest',
  lowUsd: '0.000001',
  expectedUsd: '0.000002',
  highUsd: '0.000003',
  resolvedModelId: null,
};

const validTotal: CostEstimateTotalsDTO = {
  lowUsd: '0.000001',
  expectedUsd: '0.000002',
  highUsd: '0.000003',
};

describe('CostEstimateResponseDTO — perVertex must be an array (M8)', () => {
  it('FAILS when perVertex is a plain object (not an array)', async () => {
    const dto = plainToInstance(CostEstimateResponseDTO, {
      perVertex: { vertexId: 'v1' }, // object, not array
      total: validTotal,
      warnings: [],
    });
    const errors = await validate(dto);
    const pvErr = errors.find((e) => e.property === 'perVertex');
    expect(pvErr).toBeDefined();
    expect(Object.keys(pvErr!.constraints ?? {})).toContain('isArray');
  });

  it('FAILS when perVertex is a string', async () => {
    const dto = plainToInstance(CostEstimateResponseDTO, {
      perVertex: 'not-an-array',
      total: validTotal,
      warnings: [],
    });
    const errors = await validate(dto);
    const pvErr = errors.find((e) => e.property === 'perVertex');
    expect(pvErr).toBeDefined();
    expect(Object.keys(pvErr!.constraints ?? {})).toContain('isArray');
  });

  it('PASSES when perVertex is a valid array of vertices', async () => {
    const dto = plainToInstance(CostEstimateResponseDTO, {
      perVertex: [validVertex],
      total: validTotal,
      warnings: [],
    });
    const errors = await validate(dto);
    expect(errors.filter((e) => e.property === 'perVertex')).toHaveLength(0);
  });

  it('PASSES when perVertex is an empty array', async () => {
    const dto = plainToInstance(CostEstimateResponseDTO, {
      perVertex: [],
      total: validTotal,
      warnings: [],
    });
    const errors = await validate(dto);
    expect(errors.filter((e) => e.property === 'perVertex')).toHaveLength(0);
  });
});
