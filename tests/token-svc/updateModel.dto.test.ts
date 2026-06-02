import 'reflect-metadata';
import { validateSync } from 'class-validator';
import { plainToInstance } from 'class-transformer';
import { UpdateModelDTO } from '../../src/token-svc/model.dto.js';
import { UpdateLlmDTO } from '../../src/token-svc/llm.dto.js';

describe('UpdateModelDTO (N18)', () => {
  it('accepts an empty patch (all fields optional)', () => {
    const dto = plainToInstance(UpdateModelDTO, {});
    expect(validateSync(dto)).toHaveLength(0);
  });

  it('accepts a partial patch with displayName only', () => {
    const dto = plainToInstance(UpdateModelDTO, { displayName: 'Claude Sonnet 5' });
    expect(validateSync(dto)).toHaveLength(0);
  });

  it('llmId is not a validated field (identity excluded from validators)', () => {
    // OmitType drops validators for llmId — a non-UUID llmId should not produce a UUID error.
    const dto = plainToInstance(UpdateModelDTO, { llmId: 'not-a-uuid', displayName: 'x' });
    const errors = validateSync(dto, { whitelist: true });
    const llmIdErrors = errors.filter((e) => e.property === 'llmId');
    expect(llmIdErrors).toHaveLength(0);
  });

  it('slug is not a validated field (identity excluded from validators)', () => {
    // OmitType drops validators for slug — an invalid slug should not produce an error.
    const dto = plainToInstance(UpdateModelDTO, { slug: 'INVALID SLUG!!!', displayName: 'x' });
    const errors = validateSync(dto, { whitelist: true });
    const slugErrors = errors.filter((e) => e.property === 'slug');
    expect(slugErrors).toHaveLength(0);
  });
});

describe('UpdateLlmDTO (N18)', () => {
  it('accepts an empty patch (all fields optional)', () => {
    const dto = plainToInstance(UpdateLlmDTO, {});
    expect(validateSync(dto)).toHaveLength(0);
  });

  it('accepts a patch with displayName only', () => {
    const dto = plainToInstance(UpdateLlmDTO, { displayName: 'Anthropic (updated)' });
    expect(validateSync(dto)).toHaveLength(0);
  });

  it('slug is not a validated field (identity excluded from validators)', () => {
    // OmitType drops validators for slug — an invalid slug value should not produce an error.
    const dto = plainToInstance(UpdateLlmDTO, { slug: 'INVALID SLUG!!!', displayName: 'x' });
    const errors = validateSync(dto, { whitelist: true });
    const slugErrors = errors.filter((e) => e.property === 'slug');
    expect(slugErrors).toHaveLength(0);
  });
});
