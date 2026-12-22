import { validateSync } from 'class-validator';
import { plainToInstance } from 'class-transformer';
import { CreateLlmDTO, LlmRowDTO } from '../../src/token-svc/llm.dto.js';
import { CreateModelDTO, ModelRowDTO } from '../../src/token-svc/model.dto.js';
import { ModelPriceRowDTO, SetModelPriceDTO } from '../../src/token-svc/modelPrice.dto.js';
import { PublicLlmDTO, PublicModelDTO, PublicModelPriceDTO } from '../../src/token-svc/catalogPublic.dto.js';

describe('Catalog DTOs', () => {
  it('CreateLlmDTO requires slug and displayName', () => {
    expect(validateSync(plainToInstance(CreateLlmDTO, { slug: 'anthropic', displayName: 'Anthropic' }))).toHaveLength(0);
    expect(validateSync(plainToInstance(CreateLlmDTO, { slug: '', displayName: '' })).length).toBeGreaterThan(0);
  });

  // These options are the global pipe of BOTH hops (svc and token-svc): svc
  // forwards the body unchanged, so a name mismatch is a 400 on every request.
  const pipe = { whitelist: true, forbidNonWhitelisted: true };

  it('CreateModelDTO identifies the provider by llmSlug, as token-svc requires (shared-dto-018-01)', () => {
    const body = { llmSlug: 'anthropic', slug: 'claude-sonnet-4-6', displayName: 'Claude Sonnet 4.6' };
    expect(validateSync(plainToInstance(CreateModelDTO, body), pipe)).toHaveLength(0);

    const { llmSlug: _omitted, ...withoutLlm } = body;
    expect(validateSync(plainToInstance(CreateModelDTO, withoutLlm), pipe).map((e) => e.property)).toEqual(['llmSlug']);
    expect(validateSync(plainToInstance(CreateModelDTO, { ...body, llmId: '11111111-2222-4333-8444-555555555555' }), pipe).map((e) => e.property)).toEqual(['llmId']);
  });

  it('CreateModelDTO carries the optional capability fields token-svc accepts (shared-dto-018-01)', () => {
    const body = { llmSlug: 'anthropic', slug: 'claude-sonnet-4-6', displayName: 'Claude Sonnet 4.6' };
    const caps = { maxContextTokens: 200000, supportsToolCalling: true, supportsStructuredOutput: true, supportsStreaming: true, supportsVision: false };
    expect(validateSync(plainToInstance(CreateModelDTO, { ...body, ...caps }), pipe)).toHaveLength(0);
    expect(validateSync(plainToInstance(CreateModelDTO, { ...body, maxContextTokens: -1 }), pipe)).toHaveLength(1);
    expect(validateSync(plainToInstance(CreateModelDTO, { ...body, supportsVision: 'yes' }), pipe)).toHaveLength(1);
  });

  it('SetModelPriceDTO rejects currency, which token-svc rejects too (shared-dto-018-02)', () => {
    const rates = { inputMicroCentsPerToken: '300', outputMicroCentsPerToken: '1500', cacheWriteMicroCentsPerToken: '0', cacheReadMicroCentsPerToken: '0' };
    expect(validateSync(plainToInstance(SetModelPriceDTO, { ...rates, currency: 'USD' }), pipe).map((e) => e.property)).toEqual(['currency']);
  });

  it('SetModelPriceDTO carries the speech rates, so repricing need not zero them (shared-dto-018-03)', () => {
    const rates = { inputMicroCentsPerToken: '0', outputMicroCentsPerToken: '0', cacheWriteMicroCentsPerToken: '0', cacheReadMicroCentsPerToken: '0' };
    expect(validateSync(plainToInstance(SetModelPriceDTO, { ...rates, audioSecondMicroCents: '7166', charMicroCents: '1500' }), pipe)).toHaveLength(0);
    expect(validateSync(plainToInstance(SetModelPriceDTO, { ...rates, audioSecondMicroCents: '-1' }), pipe)).toHaveLength(1);
    expect(validateSync(plainToInstance(SetModelPriceDTO, { ...rates, charMicroCents: '1.5' }), pipe)).toHaveLength(1);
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

  it('PublicLlmDTO includes id, slug, and displayName', () => {
    const llm: PublicLlmDTO = {
      id: 'aaaaaaaa-bbbb-4ccc-8ddd-eeeeeeeeeeee',
      slug: 'anthropic',
      displayName: 'Anthropic',
    };
    expect(llm.id).toBe('aaaaaaaa-bbbb-4ccc-8ddd-eeeeeeeeeeee');
    expect(llm.slug).toBe('anthropic');
  });

  it('PublicModelPriceDTO includes id, modelId, effectiveTo; currency is optional', () => {
    // with all fields including optional currency
    const priceWithCurrency: PublicModelPriceDTO = {
      id: '11111111-2222-4333-8444-555555555555',
      modelId: 'aaaaaaaa-bbbb-4ccc-8ddd-eeeeeeeeeeee',
      inputMicroCentsPerToken: '300',
      outputMicroCentsPerToken: '1500',
      cacheWriteMicroCentsPerToken: '0',
      cacheReadMicroCentsPerToken: '0',
      currency: 'USD',
      effectiveFrom: '2026-05-09T00:00:00.000Z',
      effectiveTo: null,
    };
    expect(priceWithCurrency.currency).toBe('USD');
    expect(priceWithCurrency.effectiveTo).toBeNull();

    // wire shape — no currency (the catalog omits it)
    const priceWireShape: PublicModelPriceDTO = {
      id: '11111111-2222-4333-8444-555555555555',
      modelId: 'aaaaaaaa-bbbb-4ccc-8ddd-eeeeeeeeeeee',
      inputMicroCentsPerToken: '300',
      outputMicroCentsPerToken: '1500',
      cacheWriteMicroCentsPerToken: '0',
      cacheReadMicroCentsPerToken: '0',
      effectiveFrom: '2026-05-09T00:00:00.000Z',
      effectiveTo: '2026-12-31T23:59:59.000Z',
    };
    expect(priceWireShape.currency).toBeUndefined();
    expect(priceWireShape.effectiveTo).toBe('2026-12-31T23:59:59.000Z');
  });

  it('PublicModelDTO has rich wire shape: id, llmId, isActive, retiredAt, nested llm, nullable currentPrice', () => {
    const price: PublicModelPriceDTO = {
      id: 'pppppppp-2222-4333-8444-555555555555',
      modelId: 'mmmmmmmm-bbbb-4ccc-8ddd-eeeeeeeeeeee',
      inputMicroCentsPerToken: '300',
      outputMicroCentsPerToken: '1500',
      cacheWriteMicroCentsPerToken: '0',
      cacheReadMicroCentsPerToken: '0',
      effectiveFrom: '2026-01-01T00:00:00.000Z',
      effectiveTo: null,
    };
    const llm: PublicLlmDTO = {
      id: 'llllllll-bbbb-4ccc-8ddd-eeeeeeeeeeee',
      slug: 'anthropic',
      displayName: 'Anthropic',
    };
    const model: PublicModelDTO = {
      id: 'mmmmmmmm-bbbb-4ccc-8ddd-eeeeeeeeeeee',
      llmId: 'llllllll-bbbb-4ccc-8ddd-eeeeeeeeeeee',
      slug: 'claude-sonnet-4-6',
      displayName: 'Claude Sonnet 4.6',
      isActive: true,
      retiredAt: null,
      currentPrice: price,
      llm,
    };
    expect(model.id).toBe('mmmmmmmm-bbbb-4ccc-8ddd-eeeeeeeeeeee');
    expect(model.llmId).toBe('llllllll-bbbb-4ccc-8ddd-eeeeeeeeeeee');
    expect(model.isActive).toBe(true);
    expect(model.retiredAt).toBeNull();
    expect(model.currentPrice?.outputMicroCentsPerToken).toBe('1500');
    expect(model.llm?.slug).toBe('anthropic');
  });

  it('PublicModelDTO allows null currentPrice and null llm', () => {
    const model: PublicModelDTO = {
      id: 'mmmmmmmm-bbbb-4ccc-8ddd-eeeeeeeeeeee',
      llmId: 'llllllll-bbbb-4ccc-8ddd-eeeeeeeeeeee',
      slug: 'claude-sonnet-4-6',
      displayName: 'Claude Sonnet 4.6',
      isActive: false,
      retiredAt: '2026-06-01T00:00:00.000Z',
      currentPrice: null,
      llm: null,
    };
    expect(model.currentPrice).toBeNull();
    expect(model.llm).toBeNull();
    expect(model.retiredAt).toBe('2026-06-01T00:00:00.000Z');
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
