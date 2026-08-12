import 'reflect-metadata';
import { validate } from 'class-validator';
import { plainToInstance } from 'class-transformer';
import { COST_ESTIMATE_MAX_ITERATIONS, COST_ESTIMATE_MAX_SAMPLE_CHARS, CostEstimateRequestDTO, CostEstimateSampleSizesDTO } from '../../src/cost/cost-estimate.dto.js';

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

describe('CostEstimateRequestDTO — per-value numeric bounds', () => {
  async function messagesFor(body: Record<string, unknown>): Promise<string[]> {
    const dto = plainToInstance(CostEstimateRequestDTO, { flowData: { nodes: [], edges: [] }, sampleSizesByVertexId: {}, ...body });
    const errors = await validate(dto);
    return errors.flatMap((e) => Object.values(e.constraints ?? {}));
  }

  it('rejects a non-numeric sample size and names the vertex', async () => {
    const messages = await messagesFor({ sampleSizesByVertexId: { v1: 100, v2: 'huge' } });
    expect(messages).toHaveLength(1);
    expect(messages[0]).toContain('sampleSizesByVertexId["v2"]');
  });

  it('rejects Infinity smuggled in as a JSON literal (1e999)', async () => {
    const parsed = JSON.parse('{"sampleSizesByVertexId":{"v1":1e999}}') as Record<string, unknown>;
    const messages = await messagesFor(parsed);
    expect(messages).toHaveLength(1);
    expect(messages[0]).toContain('sampleSizesByVertexId["v1"]');
  });

  it('rejects negative and over-ceiling values on every numeric map', async () => {
    expect(await messagesFor({ sampleSizesByVertexId: { v1: -1 } })).toHaveLength(1);
    expect(await messagesFor({ sampleSizesByVertexId: { v1: COST_ESTIMATE_MAX_SAMPLE_CHARS + 1 } })).toHaveLength(1);
    expect(await messagesFor({ iterationsByLoopVertexId: { loop: -5 } })).toHaveLength(1);
    expect(await messagesFor({ iterationsByLoopVertexId: { loop: COST_ESTIMATE_MAX_ITERATIONS + 1 } })).toHaveLength(1);
    expect(await messagesFor({ expectedIterationsByAgentVertexId: { agent: Number.NaN } })).toHaveLength(1);
    expect(await messagesFor({ expectedIterationsByAgentVertexId: { agent: COST_ESTIMATE_MAX_ITERATIONS + 1 } })).toHaveLength(1);
  });

  it('still accepts values at the ceiling — the bound is inclusive', async () => {
    expect(
      await messagesFor({
        sampleSizesByVertexId: { v1: COST_ESTIMATE_MAX_SAMPLE_CHARS },
        iterationsByLoopVertexId: { loop: COST_ESTIMATE_MAX_ITERATIONS },
        expectedIterationsByAgentVertexId: { agent: COST_ESTIMATE_MAX_ITERATIONS },
      }),
    ).toEqual([]);
  });

  it('accepts an over-100K loop override — svc clamps + warns, the API does not 400', async () => {
    expect(await messagesFor({ iterationsByLoopVertexId: { loop: 250_000 } })).toEqual([]);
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
