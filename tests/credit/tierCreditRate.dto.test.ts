import 'reflect-metadata';
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { TierCreditRateDTO } from '../../src/credit/tierCreditRate.dto.js';

const publishedRow = {
  id: 'b6c7e3f0-1d4f-4a3b-9b1d-0a8e9f2c1234',
  tierKey: 'DEEP',
  version: '1.0',
  status: 'PUBLISHED',
  provider: 'anthropic',
  modelSlug: 'claude-opus-4-8',
  inPerCredit: 440,
  outPerCredit: 88,
  cacheReadPerCredit: 4400,
  cacheWritePerCredit: 352,
  marginTargetBps: 15000,
  marginFloorBps: 12000,
  computedBlendedMarginBps: 14200,
  notifyTenants: false,
  rateChangeNote: null,
  publishedAt: '2026-07-05T12:00:00.000Z',
  publishedBy: 'admin',
  createdAt: '2026-07-01T00:00:00.000Z',
};

describe('TierCreditRateDTO', () => {
  it('round-trips a PUBLISHED row', async () => {
    const dto = plainToInstance(TierCreditRateDTO, publishedRow);
    const errors = await validate(dto);
    expect(errors).toHaveLength(0);
    expect(dto.status).toBe('PUBLISHED');
    expect(dto.computedBlendedMarginBps).toBe(14200);
  });

  it('round-trips a DRAFT row with null publish fields', async () => {
    const draftRow = {
      ...publishedRow,
      status: 'DRAFT',
      computedBlendedMarginBps: null,
      publishedAt: null,
      publishedBy: null,
    };
    const dto = plainToInstance(TierCreditRateDTO, draftRow);
    const errors = await validate(dto);
    expect(errors).toHaveLength(0);
    expect(dto.publishedAt).toBeNull();
    expect(dto.computedBlendedMarginBps).toBeNull();
  });

  it('rejects a missing id', async () => {
    const { id: _id, ...rest } = publishedRow;
    const dto = plainToInstance(TierCreditRateDTO, rest);
    const errors = await validate(dto);
    expect(errors.some((e) => e.property === 'id')).toBe(true);
  });
});
