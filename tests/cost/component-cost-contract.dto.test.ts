import 'reflect-metadata';
import type { ComponentCostContractDTO } from '../../src/cost/component-cost-contract.dto.js';

describe('ComponentCostContractDTO — loop arm', () => {
  it('round-trips a loop contract with all required fields', () => {
    const contract: ComponentCostContractDTO = {
      kind: 'loop',
      itemsInput: 'items',
      itemsPath: 'itemsPath',
      bodyVertexEndIdInput: 'endVertexId',
      defaultIterations: 10,
    };
    const json = JSON.parse(JSON.stringify(contract));
    expect(json.kind).toBe('loop');
    expect(json.defaultIterations).toBe(10);
  });
});

describe('ComponentCostContractDTO — agent cache fields', () => {
  it('round-trips cacheableInputs + providerCacheable when present', () => {
    const contract: ComponentCostContractDTO = {
      kind: 'agent',
      modelFrom: { handleInput: 'llm' },
      promptInputs: ['input', 'systemPrompt'],
      iterationsFrom: 'maxIterations',
      expectedIterations: 3,
      toolGrowthFactor: 0.5,
      cacheableInputs: ['systemPrompt'],
      providerCacheable: 'anthropic-explicit',
    };
    const json = JSON.parse(JSON.stringify(contract));
    expect(json.cacheableInputs).toEqual(['systemPrompt']);
    expect(json.providerCacheable).toBe('anthropic-explicit');
  });

  it('omits cache fields when undefined', () => {
    const contract: ComponentCostContractDTO = {
      kind: 'agent',
      modelFrom: { handleInput: 'llm' },
      promptInputs: ['input'],
      iterationsFrom: 'maxIterations',
      expectedIterations: 3,
      toolGrowthFactor: 0.5,
    };
    const json = JSON.parse(JSON.stringify(contract));
    expect(json.cacheableInputs).toBeUndefined();
    expect(json.providerCacheable).toBeUndefined();
  });
});
