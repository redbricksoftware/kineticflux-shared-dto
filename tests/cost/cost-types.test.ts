import 'reflect-metadata';
import type { ComponentCostContractDTO } from '../../src/cost/component-cost-contract.dto.js';
import { CostEstimateRequestDTO } from '../../src/cost/cost-estimate.dto.js';
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';

describe('ComponentCostContractDTO', () => {
  it('narrows on kind discriminator', () => {
    const c: ComponentCostContractDTO = {
      kind: 'agent',
      modelFrom: { handleInput: 'llm' },
      promptInputs: ['input', 'systemPrompt'],
      iterationsFrom: 'maxIterations',
      expectedIterations: 3,
      toolGrowthFactor: 0.5,
    };
    expect(c.kind).toBe('agent');
  });

  it('accepts every contract kind at compile time', () => {
    const kinds: ComponentCostContractDTO[] = [
      { kind: 'agent', modelFrom: { handleInput: 'llm' }, promptInputs: ['x'], iterationsFrom: 'n', expectedIterations: 1, toolGrowthFactor: 0 },
      { kind: 'llmHandle', modelFrom: 'model' },
      { kind: 'tool', outputSize: { kind: 'fixed', chars: 100 } },
      { kind: 'passthrough', outputSize: { kind: 'echoInput' } },
      { kind: 'apiCall', pricePerCallMicros: '0', outputSize: { kind: 'unknown' } },
      { kind: 'llmCall', modelFrom: { handleInput: 'llm' }, promptInputs: ['data'], schemaInput: 'schema', retryFactor: 2 },
      { kind: 'llmCall', modelFrom: { handleInput: 'llm' } },
      { kind: 'dbCall', outputSize: { kind: 'unknown' } },
      { kind: 'embeddingCall', modelFrom: 'model', outputSize: { kind: 'unknown' } },
      { kind: 'ragCall', modelFrom: 'embeddingModel', outputSize: { kind: 'unknown' } },
      { kind: 'loop', itemsInput: 'items', itemsPath: 'p', bodyVertexEndIdInput: 'end', defaultIterations: 1 },
    ];
    expect(kinds).toHaveLength(11);
  });
});

describe('CostEstimateRequestDTO', () => {
  it('validates when flowData and sampleSizesByVertexId are provided', async () => {
    const dto = plainToInstance(CostEstimateRequestDTO, {
      flowData: { nodes: [], edges: [], viewport: { x: 0, y: 0, zoom: 1 } },
      sampleSizesByVertexId: { 'v1': 100 },
    });
    const errors = await validate(dto);
    expect(errors).toHaveLength(0);
  });

  it('rejects when flowData is null', async () => {
    const dto = plainToInstance(CostEstimateRequestDTO, {
      flowData: null,
      sampleSizesByVertexId: {},
    });
    const errors = await validate(dto);
    expect(errors.length).toBeGreaterThan(0);
  });
});
