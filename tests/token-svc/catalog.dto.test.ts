import { validateSync } from 'class-validator';
import { plainToInstance } from 'class-transformer';
import { CreateLlmDTO, LlmRowDTO } from '../../src/token-svc/llm.dto';
import { CreateModelDTO, ModelRowDTO } from '../../src/token-svc/model.dto';
import { ModelPriceRowDTO, SetModelPriceDTO } from '../../src/token-svc/modelPrice.dto';
import { PublicLlmDTO, PublicModelDTO } from '../../src/token-svc/catalogPublic.dto';

describe('Catalog DTOs', () => {
  it('CreateLlmDTO requires slug and displayName', () => {
    expect(validateSync(plainToInstance(CreateLlmDTO, { slug: 'anthropic', displayName: 'Anthropic' }))).toHaveLength(0);
    expect(validateSync(plainToInstance(CreateLlmDTO, { slug: '', displayName: '' })).length).toBeGreaterThan(0);
  });

  it('CreateModelDTO requires llmId + slug', () => {
    const ok = plainToInstance(CreateModelDTO, {
      llmId: '11111111-2222-4333-8444-555555555555',
      slug: 'claude-sonnet-4-6',
      displayName: 'Claude Sonnet 4.6',
    });
    expect(validateSync(ok)).toHaveLength(0);
  });

  it('SetModelPriceDTO accepts integer-string micro-cents', () => {
    const ok = plainToInstance(SetModelPriceDTO, {
      inputMicroCentsPerToken: '300',
      outputMicroCentsPerToken: '1500',
      cacheWriteMicroCentsPerToken: '0',
      cacheReadMicroCentsPerToken: '0',
    });
    expect(validateSync(ok)).toHaveLength(0);
  });

  it('PublicModelDTO includes a current-price snapshot', () => {
    const m: PublicModelDTO = {
      llm: 'anthropic',
      slug: 'claude-sonnet-4-6',
      displayName: 'Claude Sonnet 4.6',
      currentPrice: {
        inputMicroCentsPerToken: '300',
        outputMicroCentsPerToken: '1500',
        cacheWriteMicroCentsPerToken: '0',
        cacheReadMicroCentsPerToken: '0',
        effectiveFrom: '2026-05-09T00:00:00.000Z',
        currency: 'USD',
      },
    };
    expect(m.currentPrice.outputMicroCentsPerToken).toBe('1500');
  });

  it('shape compatibility for ModelPriceRowDTO', () => {
    const row: ModelPriceRowDTO = {
      id: 'pp',
      modelId: 'mm',
      inputMicroCentsPerToken: '300',
      outputMicroCentsPerToken: '1500',
      cacheWriteMicroCentsPerToken: '0',
      cacheReadMicroCentsPerToken: '0',
      currency: 'USD',
      effectiveFrom: '2026-05-09T00:00:00.000Z',
      effectiveTo: null,
    };
    expect(row.effectiveTo).toBeNull();
  });

  it('shape compatibility for LlmRowDTO and ModelRowDTO', () => {
    const llm: LlmRowDTO = { id: 'l', slug: 'anthropic', displayName: 'Anthropic' };
    const m: ModelRowDTO = {
      id: 'm', llmId: 'l', slug: 'claude-sonnet-4-6', displayName: 'Claude Sonnet 4.6',
      isActive: true, retiredAt: null,
    };
    expect(llm.slug).toBe('anthropic');
    expect(m.isActive).toBe(true);
  });
});
