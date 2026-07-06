import 'reflect-metadata';
import { validate } from 'class-validator';
import { plainToInstance } from 'class-transformer';
import { PostAdminUsageDTO } from '../../src/token-svc/postAdminUsage.dto.js';

const baseUsage = {
  orgId: '550e8400-e29b-41d4-a716-446655440000',
  name: 'agent-run',
  occurredAt: '2026-05-09T00:00:00.000Z',
  llm: 'anthropic',
  model: 'claude-sonnet-4-6',
  inputTokens: '1000',
  outputTokens: '500',
};

describe('PostAdminUsageDTO producer-contract fields', () => {
  it('accepts a KF_TIER billed payload', async () => {
    const dto = plainToInstance(PostAdminUsageDTO, {
      ...baseUsage,
      providerSource: 'KF_TIER',
      tierKey: 'DEEP',
      tierVersion: '1.0',
    });
    const errors = await validate(dto);
    expect(errors).toHaveLength(0);
  });

  it('accepts an assistant-waived payload', async () => {
    const dto = plainToInstance(PostAdminUsageDTO, {
      ...baseUsage,
      assistant: true,
    });
    const errors = await validate(dto);
    expect(errors).toHaveLength(0);
  });

  it('rejects an invalid providerSource', async () => {
    const dto = plainToInstance(PostAdminUsageDTO, {
      ...baseUsage,
      providerSource: 'BOGUS',
    });
    const errors = await validate(dto);
    expect(errors.some((e) => e.property === 'providerSource')).toBe(true);
  });

  it('accepts a payload omitting all four producer-contract fields (all optional)', async () => {
    const dto = plainToInstance(PostAdminUsageDTO, { ...baseUsage });
    const errors = await validate(dto);
    expect(errors).toHaveLength(0);
  });
});
