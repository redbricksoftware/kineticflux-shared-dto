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

describe('ComponentCostContractDTO — llmCall arm (RC-15)', () => {
  it('accepts the full single-shot shape (LlmExtract)', () => {
    const contract: ComponentCostContractDTO = {
      kind: 'llmCall',
      modelFrom: { handleInput: 'llm' },
      promptInputs: ['data', 'instructions'],
      schemaInput: 'schema',
      retryFactor: 2,
    };
    const json = JSON.parse(JSON.stringify(contract));
    expect(json.retryFactor).toBe(2);
    expect(json.promptInputs).toEqual(['data', 'instructions']);
  });

  it('accepts the model-handle-router shape (LlmRouter) with only modelFrom', () => {
    const contract: ComponentCostContractDTO = {
      kind: 'llmCall',
      modelFrom: { handleInput: 'llm' },
    };
    const json = JSON.parse(JSON.stringify(contract));
    expect(json.kind).toBe('llmCall');
    expect(json.promptInputs).toBeUndefined();
    expect(json.schemaInput).toBeUndefined();
    expect(json.retryFactor).toBeUndefined();
  });
});

describe('ComponentCostContractDTO — dbCall/embeddingCall/ragCall arms (RC-15)', () => {
  it('round-trips a dbCall contract', () => {
    const contract: ComponentCostContractDTO = {
      kind: 'dbCall',
      outputSize: { kind: 'unknown' },
    };
    const json = JSON.parse(JSON.stringify(contract));
    expect(json.kind).toBe('dbCall');
    expect(json.outputSize.kind).toBe('unknown');
  });

  it('round-trips an embeddingCall contract with modelFrom', () => {
    const contract: ComponentCostContractDTO = {
      kind: 'embeddingCall',
      modelFrom: 'model',
      outputSize: { kind: 'unknown' },
    };
    const json = JSON.parse(JSON.stringify(contract));
    expect(json.kind).toBe('embeddingCall');
    expect(json.modelFrom).toBe('model');
  });

  it('round-trips a ragCall contract with modelFrom', () => {
    const contract: ComponentCostContractDTO = {
      kind: 'ragCall',
      modelFrom: 'embeddingModel',
      outputSize: { kind: 'unknown' },
    };
    const json = JSON.parse(JSON.stringify(contract));
    expect(json.kind).toBe('ragCall');
    expect(json.modelFrom).toBe('embeddingModel');
  });
});
