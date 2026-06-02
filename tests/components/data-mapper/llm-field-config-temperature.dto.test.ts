// tests/components/data-mapper/llm-field-config-temperature.dto.test.ts
// M22 — LlmFieldConfigDTO.temperature should be optional (align with AiConfigDTO)

import 'reflect-metadata';
import { validate } from 'class-validator';
import { plainToInstance } from 'class-transformer';
import { LlmFieldConfigDTO } from '../../../src/components/data-mapper/dynamic-field.dto.js';
import { DynamicFieldDTO } from '../../../src/components/data-mapper/dynamic-field.dto.js';

const baseLlmConfig = {
  prompt: 'Extract the field',
  bindings: ['$.name'],
  model: 'gpt-4o',
};

describe('LlmFieldConfigDTO — temperature is optional (M22)', () => {
  it('PASSES when temperature is omitted', async () => {
    const dto = plainToInstance(LlmFieldConfigDTO, baseLlmConfig);
    const errors = await validate(dto);
    expect(errors.filter((e) => e.property === 'temperature')).toHaveLength(0);
  });

  it('PASSES when temperature is provided and in range', async () => {
    const dto = plainToInstance(LlmFieldConfigDTO, { ...baseLlmConfig, temperature: 0.7 });
    const errors = await validate(dto);
    expect(errors.filter((e) => e.property === 'temperature')).toHaveLength(0);
  });

  it('FAILS when temperature is out of range (> 1)', async () => {
    const dto = plainToInstance(LlmFieldConfigDTO, { ...baseLlmConfig, temperature: 1.5 });
    const errors = await validate(dto);
    const err = errors.find((e) => e.property === 'temperature');
    expect(err).toBeDefined();
    expect(Object.keys(err!.constraints ?? {})).toContain('max');
  });

  it('FAILS when temperature is out of range (< 0)', async () => {
    const dto = plainToInstance(LlmFieldConfigDTO, { ...baseLlmConfig, temperature: -0.1 });
    const errors = await validate(dto);
    const err = errors.find((e) => e.property === 'temperature');
    expect(err).toBeDefined();
    expect(Object.keys(err!.constraints ?? {})).toContain('min');
  });
});

describe('DynamicFieldDTO llm kind — temperature optional via LlmFieldConfigDTO (M22)', () => {
  function asLlmField(llmOverrides: object) {
    return plainToInstance(DynamicFieldDTO, {
      id: 'f1',
      name: 'myField',
      scope: '$',
      outputType: 'string',
      kind: 'llm',
      llm: { ...baseLlmConfig, ...llmOverrides },
    });
  }

  it('PASSES when llm config omits temperature', async () => {
    const dto = asLlmField({});
    const errors = await validate(dto);
    expect(errors).toHaveLength(0);
  });

  it('PASSES when llm config includes valid temperature', async () => {
    const dto = asLlmField({ temperature: 0.3 });
    const errors = await validate(dto);
    expect(errors).toHaveLength(0);
  });

  it('FAILS when llm config has temperature > 1', async () => {
    const dto = asLlmField({ temperature: 2 });
    const errors = await validate(dto);
    expect(errors.length).toBeGreaterThan(0);
  });
});
