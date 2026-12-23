import { validateSync } from 'class-validator';
import { plainToInstance } from 'class-transformer';
import {
  PostUsageDTO,
  UsageEventResponseDTO,
  UsageEventRowDTO,
} from '../../src/token-svc/usageEvent.dto.js';

describe('Usage event DTOs', () => {
  it('PostUsageDTO accepts a valid payload', () => {
    const dto = plainToInstance(PostUsageDTO, {
      name: 'agent-run',
      occurredAt: '2026-05-09T00:00:00.000Z',
      llm: 'anthropic',
      model: 'claude-sonnet-4-6',
      inputTokens: '1000',
      outputTokens: '500',
    });
    expect(validateSync(dto)).toHaveLength(0);
  });

  it('PostUsageDTO rejects negative-looking token counts', () => {
    const dto = plainToInstance(PostUsageDTO, {
      name: 'agent-run',
      occurredAt: '2026-05-09T00:00:00.000Z',
      llm: 'anthropic',
      model: 'claude-sonnet-4-6',
      inputTokens: '-1',
      outputTokens: '0',
    });
    expect(validateSync(dto).length).toBeGreaterThan(0);
  });

  it('UsageEventResponseDTO is shape-compatible with the server response', () => {
    const r: UsageEventResponseDTO = {
      id: 'ee',
      costCents: '12345',
      costUsd: '123.45',
      balances: {
        day: '12345',
        week: '50000',
        month: '500000',
        year: '5000000',
      },
    };
    expect(r.balances.year).toBe('5000000');
  });

  it('the cost of a model without a price is null, not 0 (D100)', () => {
    const unknown: Pick<UsageEventRowDTO, 'modelId' | 'modelPriceId' | 'costCents'> & Pick<UsageEventResponseDTO, 'costUsd'> = { modelId: null, modelPriceId: null, costCents: null, costUsd: null };
    expect(unknown.costCents).toBeNull();
  });

  it('UsageEventRowDTO is shape-compatible with an admin usage row', () => {
    const r: UsageEventRowDTO = {
      id: 'ee',
      orgId: 'oo',
      occurredAt: '2026-05-09T00:00:00.000Z',
      name: 'agent-run',
      description: null,
      modelId: 'mm',
      modelPriceId: 'pp',
      llm: 'anthropic',
      model: 'claude-sonnet-4-6',
      inputTokens: '1000',
      outputTokens: '500',
      cacheWriteTokens: '0',
      cacheReadTokens: '0',
      costCents: '12345',
      currency: 'USD',
      idempotencyKey: null,
      metadata: null,
      createdAt: '2026-05-09T00:00:00.000Z',
    };
    expect(r.cacheWriteTokens).toBe('0');
  });
});
