import 'reflect-metadata';
import { validate } from 'class-validator';
import { plainToInstance } from 'class-transformer';
import { CostEstimateRequestDTO, CostEstimateSampleSizesDTO } from '../../src/cost/cost-estimate.dto.js';

describe('CostEstimateRequestDTO — new optional record fields', () => {
  it('accepts iterationsByLoopVertexId as a number record', async () => {
    const dto = plainToInstance(CostEstimateRequestDTO, {
      flowData: { nodes: [], edges: [] },
      sampleSizesByVertexId: {},
      iterationsByLoopVertexId: { 'loop-1': 50, 'loop-2': 10 },
    });
    const errors = await validate(dto);
    expect(errors).toHaveLength(0);
  });

  it('accepts expectedIterationsByAgentVertexId as a number record', async () => {
    const dto = plainToInstance(CostEstimateRequestDTO, {
      flowData: { nodes: [], edges: [] },
      sampleSizesByVertexId: {},
      expectedIterationsByAgentVertexId: { 'agent-1': 5 },
    });
    const errors = await validate(dto);
    expect(errors).toHaveLength(0);
  });

  it('accepts request without the new optional fields', async () => {
    const dto = plainToInstance(CostEstimateRequestDTO, {
      flowData: { nodes: [], edges: [] },
      sampleSizesByVertexId: {},
    });
    const errors = await validate(dto);
    expect(errors).toHaveLength(0);
  });
});

describe('CostEstimateSampleSizesDTO — sampleArrayLengthsByLoopVertexId', () => {
  it('carries the new array-length field', () => {
    const dto: CostEstimateSampleSizesDTO = {
      sampleSizesByVertexId: {},
      sourcedFromRunId: null,
      sampleArrayLengthsByLoopVertexId: { 'loop-1': 50 },
    };
    expect(dto.sampleArrayLengthsByLoopVertexId['loop-1']).toBe(50);
  });
});
